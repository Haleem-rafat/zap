// Axios adapter that answers the ZAP admin API from in-memory data, so the
// dashboard runs without the backend. Turned on with VITE_USE_MOCKS=true.

import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import moment from 'moment';
import * as db from './data';

const LATENCY = 250;

type TQuery = Record<string, any>;
type THandler = (match: RegExpMatchArray, query: TQuery, body: any) => unknown;

const message = (en: string, ar = en) => ({ en, ar });

// --------------------------------------------------------------- helpers

function ok(data: unknown, extra: Record<string, unknown> = {}) {
  return {
    statusCode: 200,
    event: 'SUCCESS',
    localizedMessage: message('Done successfully', 'تمت العملية بنجاح'),
    payload: { data, ...extra },
  };
}

function paged<T>(list: T[], query: TQuery) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.max(1, Number(query.limit) || 20);
  const data = list.slice((page - 1) * limit, page * limit);
  return ok(data, {
    page,
    limit,
    total: list.length,
    length: data.length,
    pages: Math.max(1, Math.ceil(list.length / limit)),
  });
}

class MockError extends Error {
  constructor(public status: number, public text: string) {
    super(text);
  }
}
const notFound = () => {
  throw new MockError(404, 'Not found');
};
const find = <T extends { _id: string }>(list: T[], itemId: string): T =>
  list.find((item) => item._id === itemId) ?? notFound();

const newId = (prefix: string) =>
  `${prefix}${Date.now().toString(16)}${Math.floor(Math.random() * 1e6).toString(16)}`
    .padEnd(24, '0')
    .slice(0, 24);

const text = (value: unknown) => String(value ?? '').toLowerCase();
const matches = (query: string | undefined, ...fields: unknown[]) =>
  !query || fields.some((field) => text(field).includes(text(query)));

const optionValue = (value: any) =>
  value && typeof value === 'object' ? value.value ?? value._id : value;

function inRange(date: string, query: TQuery) {
  const time = new Date(date).getTime();
  const from = Number(query.dateFrom) || 0;
  const to = Number(query.dateTo) || Infinity;
  return time >= from && time <= to;
}

function growth(list: { createdAt: string }[], total = list.length) {
  const last = list.filter((item) =>
    inRange(item.createdAt, { dateFrom: db.NOW - 30 * db.DAY })
  ).length;
  const before = list.filter((item) =>
    inRange(item.createdAt, { dateFrom: db.NOW - 60 * db.DAY, dateTo: db.NOW - 30 * db.DAY })
  ).length;
  const growthPercentage = before ? Math.round(((last - before) / before) * 100) : last ? 100 : 0;
  return { total, growthPercentage };
}

const paidOrders = () => db.orders.filter((order) => order.status !== 'rejected');

function soldProducts(query: TQuery) {
  const sold = new Map<string, { product: any; totalSales: number; totalRevenue: number }>();
  paidOrders()
    .filter((order) => inRange(order.createdAt, query))
    .forEach((order) =>
      order.orderedProducts.forEach(({ product, quantity }) => {
        const row = sold.get(product.id) ?? { product, totalSales: 0, totalRevenue: 0 };
        row.totalSales += quantity;
        row.totalRevenue += quantity * product.priceAfterDiscount;
        sold.set(product.id, row);
      })
    );
  return [...sold.values()].sort((a, b) => b.totalRevenue - a.totalRevenue);
}

function revenueByDay(query: TQuery) {
  // "life time" sends dateFrom=0: start at the first order instead of 1970
  const first = new Date(db.orders[db.orders.length - 1].createdAt).getTime();
  const from = moment(Math.max(Number(query.dateFrom) || db.NOW - 30 * db.DAY, first)).startOf(
    'day'
  );
  const to = moment(Number(query.dateTo) || db.NOW).startOf('day');
  const days: { date: string; totalOrders: number; totalRevenue: number }[] = [];
  for (const day = from.clone(); day.isSameOrBefore(to) && days.length < 400; day.add(1, 'day')) {
    const orders = paidOrders().filter((order) => moment(order.createdAt).isSame(day, 'day'));
    days.push({
      date: day.format('DD-MM-YYYY'),
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + order.amountTotal, 0),
    });
  }
  return days;
}

const isExpired = (offer: (typeof db.offers)[number]) =>
  new Date(offer.expiryDate).getTime() < db.NOW;

function productFromBody(body: any, product: any = {}) {
  const pickOption = (list: any[], value: any) => list.find((o) => o._id === optionValue(value));
  return Object.assign(product, {
    title: { en: body.titleEn ?? product.title?.en, ar: body.titleAr ?? product.title?.ar },
    description: {
      en: body.descriptionEn ?? product.description?.en,
      ar: body.descriptionAr ?? product.description?.ar,
    },
    price: Number(body.price ?? product.price ?? 0),
    priceAfterDiscount: Number(body.price ?? product.price ?? 0),
    currency: optionValue(body.currency) || product.currency || 'AED',
    images: body.images ?? product.images ?? [],
    video: body.video ?? product.video,
    hyperLink: body.hyperLink ?? product.hyperLink,
    quantityInStock: Number(body.quantityInStock ?? product.quantityInStock ?? 0),
    weight: body.weight ?? product.weight,
    weightUnit: body.weightUnit ?? product.weightUnit,
    category: db.categories.find((c) => c._id === body.categoryId) ?? product.category,
    brand: pickOption(db.brands, body.brand ?? body.brandId) ?? product.brand,
    applicationSite:
      pickOption(db.applicationSites, body.applicationSite) ?? product.applicationSite,
    degreeOfPenetration:
      pickOption(db.degreesOfPenetration, body.degreeOfPenetration) ?? product.degreeOfPenetration,
    protocol: pickOption(db.protocols, body.protocol) ?? product.protocol,
    manufacturer: pickOption(db.manufacturers, body.manufacturer) ?? product.manufacturer,
  });
}

// --------------------------------------------------------------- tokens

// unsigned JWT: the app only decodes it for the user and the expiry date
const base64Url = (value: unknown) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))))
    .replace(/=+$/, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

function session(email?: string) {
  const admin = db.demoAdmin;
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    _id: admin._id,
    email: email || admin.email,
    firstName: admin.firstName,
    lastName: admin.lastName,
    status: 'ACTIVE',
    permissions: db.permissions,
    iat: now,
    exp: now + 30 * 24 * 3600,
  };
  const token = `${base64Url({ alg: 'none', typ: 'JWT' })}.${base64Url(claims)}.demo`;
  return { ...claims, accessToken: token, refreshToken: token };
}

// --------------------------------------------------------------- routes

const ID = '([^/]+)';
const routes: [string, RegExp, THandler][] = [];
const on = (method: string, path: string, handler: THandler) =>
  routes.push([method, new RegExp(`^${path}$`), handler]);

// auth
on('post', '/admins/admin/auth/public/login-email', (_m, _q, body) => ok(session(body?.email)));
on('post', '/admins/admin/auth/private-auth/refresh-token', () => ok(session()));
on('post', '/admins/admin/auth/public/forget-password', (_m, _q, body) =>
  ok({ email: body?.email })
);
on('post', '/admins/admin/auth/public/verify-forget-password-email', () => ok(session()));
on('post', '/admins/admin/auth/private-auth/reset-password', () => ok({}));

// upload links: the real app PUTs the file to S3, here any picture stands in
on('get', '/.*/pre-signed-url(/.*)?', (_m, query) =>
  ok({
    preSignedUrl: `mock-upload://${query.filename ?? 'file'}`,
    cloudFrontUrl: `https://picsum.photos/seed/zap-upload-${Date.now()}/600/600`,
  })
);
on('put', 'mock-upload://.*', () => ok({}));

// admins & roles
on('get', '/admins/admin/admin', (_m, query) => paged(db.admins, query));
on('get', `/admins/admin/admin/${ID}`, ([, adminId]) => ok(find(db.admins, adminId)));
on('post', '/admins/admin/admin', (_m, _q, body) => {
  const role = db.roles.find((r) => r._id === optionValue(body.roleId)) ?? db.roles[1];
  db.admins.unshift({ ...db.admins[1], ...body, _id: newId('a0'), role, status: 'ACTIVE' });
  return ok(db.admins[0]);
});
on('patch', `/admins/admin/admin/(suspend|unsuspend)/${ID}`, ([, action, adminId]) => {
  const admin = find(db.admins, adminId);
  admin.status = action === 'suspend' ? 'SUSPENDED' : 'ACTIVE';
  return ok(admin);
});
on('patch', `/admins/admin/admin/${ID}`, ([, adminId], _q, body) => {
  const admin = find(db.admins, adminId);
  const role = db.roles.find((r) => r._id === optionValue(body.roleId));
  Object.assign(admin, { ...body, role: role ?? admin.role });
  return ok(admin);
});
on('delete', `/admins/admin/admin/${ID}`, ([, adminId]) => {
  db.admins.splice(db.admins.indexOf(find(db.admins, adminId)), 1);
  return ok({});
});
on('patch', '/admins/admin/profile', (_m, _q, body) => ok(Object.assign(db.demoAdmin, body)));

on('get', '/admins/admin/roles', (_m, query) => paged(db.roles, query));
on('get', `/admins/admin/roles/${ID}`, ([, roleId]) => ok(find(db.roles, roleId)));
on('post', '/admins/admin/roles', (_m, _q, body) => {
  db.roles.push({ _id: newId('r0'), permissions: db.permissions, ...body });
  return ok(db.roles[db.roles.length - 1]);
});
on('patch', `/admins/admin/roles/${ID}`, ([, roleId], _q, body) =>
  ok(Object.assign(find(db.roles, roleId), body))
);
on('delete', `/admins/admin/roles/${ID}`, ([, roleId]) => {
  db.roles.splice(db.roles.indexOf(find(db.roles, roleId)), 1);
  return ok({});
});

// plans
on('get', '/subscriptions/admin/plans', (_m, query) => paged(db.plans, query));

// dashboard analytics
on('get', '/products/admin/analytics/product-growth', () => {
  const { total, growthPercentage } = growth(db.products);
  return ok({ totalProducts: total, growthPercentage });
});
on('get', '/orders/admin/analytics/order-growth', () => {
  const { total, growthPercentage } = growth(db.orders);
  return ok({ totalOrders: total, growthPercentage });
});
on('get', '/users/admin/analytics/doctor-growth', () => {
  const { total, growthPercentage } = growth(db.doctors);
  return ok({ totalDoctors: total, growthPercentage });
});
on('get', '/clinics/admin/analytics/clinic-growth', () => {
  const { total, growthPercentage } = growth(db.clinics);
  return ok({ totalClinics: total, growthPercentage });
});
on('get', '/orders/admin/analytics/order-revenue', (_m, query) => ok(revenueByDay(query)));
on('get', '/orders/admin/analytics/order-product-volume', (_m, query) =>
  ok(
    soldProducts(query).map(({ product, totalSales }) => ({
      _id: product.id,
      title: product.title,
      images: product.images,
      price: product.price,
      currency: product.currency,
      totalSales,
    }))
  )
);
on('get', '/orders/admin/analytics/top-order-products', (_m, query) =>
  ok(
    soldProducts(query)
      .slice(0, 5)
      .map(({ product, totalSales, totalRevenue }) => ({
        _id: product.id,
        title: product.title,
        currency: product.currency,
        totalSales,
        totalRevenue,
      }))
  )
);
on('get', '/products/admin/analytics/product-stock', (_m, query) =>
  paged(
    [...db.products]
      .filter((p) => !p.isArchived)
      .sort((a, b) => a.quantityInStock - b.quantityInStock),
    query
  )
);
on('get', '/products/admin/analytics/category-revenue', (_m, query) => {
  const revenue = new Map<string, number>();
  soldProducts(query).forEach(({ product, totalRevenue }) => {
    const category = product.category ?? 'Bundles';
    revenue.set(category, (revenue.get(category) ?? 0) + totalRevenue);
  });
  const rows = db.categories
    .map((category) => ({
      _id: category._id,
      name: category.name,
      totalRevenue: revenue.get(category.name.en) ?? 0,
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue);
  return paged(rows, query);
});

// users
on('get', '/users/admin/users', (_m, query) =>
  paged(
    db.users.filter(
      (user) =>
        (!query.userType || user.userType === query.userType) &&
        (!query.emirate || user.address.emirate === query.emirate) &&
        matches(query.search, user.name, user.email, user.username, user.phoneNumber) &&
        (!query.dateFrom || inRange(user.createdAt, query))
    ),
    query
  )
);
on('get', `/users/admin/users/${ID}`, ([, userId]) => ok(find(db.users as any[], userId)));
on('put', `/users/admin/doctors/${ID}/update-approval`, ([, userId], _q, body) => {
  const doctor = find(db.doctors, userId);
  doctor.doctorUserAdminApproveStatus = body.doctorUserAdminApproveStatus ?? body.status;
  doctor.isApproved = doctor.doctorUserAdminApproveStatus === 'approved';
  return ok(doctor);
});

// clinics
on('get', '/clinics/admin/clinics', (_m, query) =>
  paged(
    db.clinics.filter(
      (clinic) =>
        (!query.emirate || clinic.address.emirate === query.emirate) &&
        matches(query.search, clinic.name, clinic.clinicOwner.name)
    ),
    query
  )
);
on('get', `/clinics/admin/clinics/${ID}`, ([, clinicId]) => ok(find(db.clinics, clinicId)));
on('patch', `/clinics/admin/clinics/${ID}/update-approval`, ([, clinicId], _q, body) => {
  const clinic = find(db.clinics, clinicId);
  clinic.clinicAdminApproveStatus = body.clinicAdminApproveStatus ?? body.status;
  clinic.isApproved = clinic.clinicAdminApproveStatus === 'approved';
  return ok(clinic);
});

// orders
on('get', '/orders/admin/orders', (_m, query) =>
  paged(
    db.orders.filter(
      (order) =>
        (!query.status || order.status === query.status) &&
        matches(query.search, order.generatedCode, order.user.name, order.user.email) &&
        (!query.dateFrom || inRange(order.createdAt, query))
    ),
    query
  )
);
on('get', `/orders/admin/orders/${ID}`, ([, orderId]) => ok(find(db.orders, orderId)));
on('patch', `/orders/admin/orders/${ID}`, ([, orderId], _q, body) =>
  ok(Object.assign(find(db.orders, orderId), { status: body.status }))
);

// categories
on('get', '/products/admin/category', (_m, query) =>
  paged(
    db.categories.filter(
      (category) =>
        matches(query.search, category.name.en, category.name.ar) &&
        (!query.status ||
          (query.status === 'active' && !category.isArchived) ||
          (query.status !== 'active' && category.isArchived))
    ),
    query
  )
);
on('get', `/products/admin/category/${ID}`, ([, categoryId]) =>
  ok(find(db.categories, categoryId))
);
on('post', '/products/admin/category', (_m, _q, body) => {
  db.categories.unshift({
    _id: newId('ca'),
    name: { en: body.nameEn, ar: body.nameAr },
    pictureUrl: body.pictureUrl,
    isArchived: false,
  });
  return ok(db.categories[0]);
});
on('patch', `/products/admin/category/(archive|unarchive)/${ID}`, ([, action, categoryId]) =>
  ok(Object.assign(find(db.categories, categoryId), { isArchived: action === 'archive' }))
);
on('patch', `/products/admin/category/${ID}`, ([, categoryId], _q, body) => {
  const category = find(db.categories, categoryId);
  category.name = { en: body.nameEn ?? category.name.en, ar: body.nameAr ?? category.name.ar };
  category.pictureUrl = body.pictureUrl ?? category.pictureUrl;
  return ok(category);
});

// products
on('get', '/products/admin/product', (_m, query) =>
  paged(
    db.products.filter(
      (product) =>
        (!query.productType || product.productType === query.productType) &&
        matches(query.search, product.title.en, product.title.ar)
    ),
    query
  )
);
on('get', `/products/admin/product/details/${ID}`, ([, productId]) =>
  ok(find(db.products as any[], productId))
);
on('post', '/products/admin/product/item', (_m, _q, body) => {
  const product = productFromBody(body, {
    ...db.items[0],
    _id: newId('pi'),
    isInOffer: false,
    appliedOffer: undefined,
    createdAt: new Date().toISOString(),
  });
  db.items.unshift(product);
  db.products.unshift(product);
  return ok(product);
});
on('patch', `/products/admin/product/item/${ID}/details`, ([, productId], _q, body) =>
  ok(productFromBody(body, find(db.products as any[], productId)))
);
on('post', '/products/admin/product/bundle', (_m, _q, body) => {
  const product: any = productFromBody(body, {
    ...db.bundles[0],
    _id: newId('pb'),
    isInOffer: false,
    appliedOffer: undefined,
    createdAt: new Date().toISOString(),
  });
  const parts = (body.itemProducts ?? []).map((itemId: string) =>
    db.items.find((i) => i._id === itemId)
  );
  if (parts.length) product.itemProducts = parts.filter(Boolean);
  db.bundles.unshift(product);
  db.products.unshift(product);
  return ok(product);
});
on('patch', `/products/admin/product/bundle/${ID}/details`, ([, productId], _q, body) =>
  ok(productFromBody(body, find(db.products as any[], productId)))
);
on('patch', `/products/admin/product/(archive|unarchive)/${ID}`, ([, action, productId]) => {
  const product = find(db.products as any[], productId);
  product.isArchived = action === 'archive';
  product.isArchivedByAdmin = product.isArchived;
  return ok(product);
});

// product options used in the product form
const productOptions: [string, any[]][] = [
  ['brand', db.brands],
  ['application-Site', db.applicationSites],
  ['degree-of-penetration', db.degreesOfPenetration],
  ['ingredient', db.ingredients],
  ['protocols', db.protocols],
  ['manufacturers', db.manufacturers],
  ['recommendationTypes', db.recommendationTypes],
];
productOptions.forEach(([path, list]) => {
  on('get', `/products/admin/${path}`, () => ok(list));
  on('post', `/products/admin/${path}`, (_m, _q, body) => {
    const name =
      body.name ?? (body.nameEn ? { en: body.nameEn, ar: body.nameAr ?? body.nameEn } : 'New');
    list.push({ _id: newId('op'), name });
    return ok(list[list.length - 1]);
  });
});

// settings
on('get', '/products/admin/payment-methods/supported-currencies', () =>
  ok(db.currencies.map((currency) => ({ _id: currency, currency })))
);
on('get', '/products/admin/payment-methods', () => ok(db.paymentMethods));
on('get', '/products/admin/shipping', () => ok(db.shipping));
on('patch', '/products/admin/shipping', (_m, _q, body) => ok(Object.assign(db.shipping, body)));

// offers
on('get', '/products/admin/offers', (_m, query) =>
  paged(
    db.offers.filter(
      (offer) =>
        !query.status || (query.status === 'expired' ? isExpired(offer) : !isExpired(offer))
    ),
    query
  )
);
on('post', '/products/admin/offers', (_m, _q, body) => {
  db.offers.unshift({
    _id: newId('of'),
    name: body.name,
    discount: Number(body.discount),
    discountType: optionValue(body.discountType),
    startDate: body.startDate,
    expiryDate: body.expiryDate,
    createdAt: new Date().toISOString(),
    products: body.products ?? [],
  });
  return ok(db.offers[0]);
});
on('get', `/products/admin/offers/${ID}/details`, ([, offerId]) => ok(find(db.offers, offerId)));
on('get', `/products/admin/offers/${ID}/products`, ([, offerId], query) => {
  const offer = find(db.offers, offerId);
  const list = offer.products
    .map((productId) => db.products.find((p) => p._id === productId))
    .filter(Boolean)
    .map((product) => db.offerProduct(offer, product));
  return paged(list, query);
});
on('post', `/products/admin/offers/${ID}/products`, ([, offerId], _q, body) => {
  const offer = find(db.offers, offerId);
  const ids: string[] = body.products ?? body.productIds ?? [];
  offer.products = [...new Set([...offer.products, ...ids])];
  return ok(offer);
});
on('delete', `/products/admin/offers/${ID}/products`, ([, offerId], _q, body) => {
  const offer = find(db.offers, offerId);
  const ids: string[] = body?.products ?? body?.productIds ?? [];
  offer.products = offer.products.filter((productId) => !ids.includes(productId));
  return ok(offer);
});

// events
const eventFromBody = (body: any, event: any = {}) => {
  const country = db.countries.find(
    (c) => c._id === optionValue(body.placeLocation?.country ?? body.country)
  );
  const city = db.cities.find((c) => c._id === optionValue(body.placeLocation?.city ?? body.city));
  return Object.assign(event, body, {
    eventType: optionValue(body.eventType) ?? event.eventType,
    regionType: optionValue(body.regionType) ?? event.regionType,
    eventPricingType: optionValue(body.eventPricingType) ?? event.eventPricingType,
    currency: optionValue(body.currency) ?? event.currency ?? 'AED',
    eventCategories: (body.eventCategories ?? [])
      .map((c: any) => db.eventCategories.find((ec) => ec._id === optionValue(c)))
      .filter(Boolean)
      .concat(body.eventCategories ? [] : event.eventCategories ?? []),
    placeLocation:
      country && city
        ? { street: body.placeLocation?.street ?? body.street, city, country }
        : event.placeLocation,
  });
};
on('get', '/events/admin/events', (_m, query) =>
  paged(
    [...db.events].sort(
      (a, b) =>
        Number(a.isOverdued) - Number(b.isOverdued) || a.startDate.localeCompare(b.startDate)
    ),
    query
  )
);
on('get', `/events/admin/events/${ID}`, ([, eventId]) => ok(find(db.events, eventId)));
on('post', '/events/admin/events', (_m, _q, body) => {
  const event = eventFromBody(body, {
    _id: newId('ev'),
    createdBy: db.events[0].createdBy,
    totalJoined: 0,
    isOverdued: false,
    eventCategories: [],
  });
  db.events.unshift(event);
  return ok(event);
});
on('patch', `/events/admin/events/${ID}`, ([, eventId], _q, body) =>
  ok(eventFromBody(body, find(db.events, eventId)))
);
on('get', '/events/admin/event-categories', () => ok(db.eventCategories));
on('post', '/events/admin/event-categories', (_m, _q, body) => {
  db.eventCategories.push({ _id: newId('ec'), isForSubscribedUsers: false, ...body });
  return ok(db.eventCategories[db.eventCategories.length - 1]);
});
on('patch', `/events/admin/event-categories/${ID}`, ([, categoryId], _q, body) =>
  ok(Object.assign(find(db.eventCategories, categoryId), body))
);

// marketing
const MK = '/marketingservices/admin';
on('get', `${MK}/marketingservice-categories/subcategories`, (_m, query) =>
  ok(
    db.marketingSubCategories.filter(
      (sub) =>
        !query.marketingServiceCategoryId ||
        sub.marketingServiceCategory._id === query.marketingServiceCategoryId
    )
  )
);
on('post', `${MK}/marketingservice-categories/subcategories`, (_m, _q, body) => {
  const category = find(db.marketingCategories, optionValue(body.marketingServiceCategoryId));
  db.marketingSubCategories.push({
    _id: newId('ms'),
    name: body.name,
    pictureUrl: body.pictureUrl,
    marketingServiceCategory: { _id: category._id, name: category.name },
  });
  return ok(db.marketingSubCategories[db.marketingSubCategories.length - 1]);
});
on('patch', `${MK}/marketingservice-categories/subcategories/${ID}`, ([, subId], _q, body) => {
  const sub = find(db.marketingSubCategories, subId);
  const category = db.marketingCategories.find(
    (c) => c._id === optionValue(body.marketingServiceCategoryId)
  );
  Object.assign(sub, {
    name: body.name ?? sub.name,
    pictureUrl: body.pictureUrl ?? sub.pictureUrl,
  });
  if (category) sub.marketingServiceCategory = { _id: category._id, name: category.name };
  return ok(sub);
});
on('get', `${MK}/marketingservice-categories`, () => ok(db.marketingCategories));
on('post', `${MK}/marketingservice-categories`, (_m, _q, body) => {
  db.marketingCategories.push({ _id: newId('mc'), name: body.name, pictureUrl: body.pictureUrl });
  return ok(db.marketingCategories[db.marketingCategories.length - 1]);
});
on('patch', `${MK}/marketingservice-categories/${ID}`, ([, categoryId], _q, body) =>
  ok(Object.assign(find(db.marketingCategories, categoryId), body))
);

const serviceFromBody = (body: any, service: any) => {
  const sub = db.marketingSubCategories.find(
    (s) => s._id === optionValue(body.marketingServiceSubCategoryId)
  );
  const category = db.marketingCategories.find(
    (c) => c._id === optionValue(body.marketingServiceCategoryId)
  );
  return Object.assign(service, {
    title: body.title ?? service.title,
    description: body.description ?? service.description,
    price: Number(body.price ?? service.price),
    currency: optionValue(body.currency) ?? service.currency,
    images: body.images ?? service.images,
    itemsOffered: body.itemsOffered ?? service.itemsOffered,
    marketingServiceCategory: category ?? service.marketingServiceCategory,
    marketingServiceSubCategory: sub ?? service.marketingServiceSubCategory,
  });
};
on('get', `${MK}/marketingservices`, (_m, query) =>
  paged(
    db.marketingServices.filter((s) => matches(query.search, s.title, s.description)),
    query
  )
);
on('get', `${MK}/marketingservices/${ID}`, ([, serviceId]) =>
  ok(find(db.marketingServices, serviceId))
);
on('post', `${MK}/marketingservices`, (_m, _q, body) => {
  const service = serviceFromBody(body, { _id: newId('sv'), createdAt: new Date().toISOString() });
  db.marketingServices.unshift(service);
  return ok(service);
});
on('patch', `${MK}/marketingservices/${ID}`, ([, serviceId], _q, body) =>
  ok(serviceFromBody(body, find(db.marketingServices, serviceId)))
);
on('get', `${MK}/marketingservice-requests`, (_m, query) => paged(db.marketingRequests, query));
on('get', `${MK}/marketingservice-requests/details/${ID}`, ([, requestId]) =>
  ok(find(db.marketingRequests, requestId))
);
on('patch', `${MK}/marketingservice-requests/update/${ID}`, ([, requestId], _q, body) =>
  ok(
    Object.assign(find(db.marketingRequests, requestId), {
      status: body.status,
      updatedAt: new Date().toISOString(),
    })
  )
);

// areas
on('get', '/areas/admin/countries', () => ok(db.countries));
on('get', '/areas/admin/cities', (_m, query) =>
  ok(db.cities.filter((city) => !query.countryId || city.countryId === query.countryId))
);

// --------------------------------------------------------------- adapter

function pathOf(config: InternalAxiosRequestConfig) {
  const url = (config.url ?? '').trim();
  if (url.startsWith('mock-upload://')) return url;
  const base = config.baseURL ?? '';
  const relative = base && url.startsWith(base) ? url.slice(base.length) : url;
  const path = relative.replace(/^[a-z]+:\/\/[^/]+/i, '').split('?')[0];
  return `/${path.replace(/^\/+|\/+$/g, '')}`;
}

function parseBody(data: unknown) {
  if (typeof data !== 'string') return data ?? {};
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
}

export async function mockAdapter(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  const method = (config.method ?? 'get').toLowerCase();
  const path = pathOf(config);
  const query: TQuery = Object.fromEntries(
    Object.entries(config.params ?? {}).filter(([, value]) => value !== undefined && value !== '')
  );
  const body = parseBody(config.data);

  await new Promise((resolve) =>
    setTimeout(resolve, path.startsWith('mock-upload') ? 400 : LATENCY)
  );

  const respond = (status: number, data: unknown): AxiosResponse => ({
    data,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    headers: {},
    config,
    request: {},
  });

  try {
    for (const [verb, pattern, handler] of routes) {
      if (verb !== method) continue;
      const match = path.match(pattern);
      if (match) return respond(200, structuredClone(handler(match, query, body)));
    }
    // anything the demo doesn't model still "works"
    if (method !== 'get') return respond(200, ok({}));
    throw new MockError(404, `No mock for ${method.toUpperCase()} ${path}`);
  } catch (error) {
    const status = error instanceof MockError ? error.status : 500;
    const response = respond(status, {
      statusCode: status,
      event: 'ERROR',
      errorType: status === 404 ? 'NOT_FOUND' : 'UNKNOWN',
      localizedMessage: message((error as Error).message),
    });
    if (status === 404) console.warn('[mock api]', (error as Error).message);
    throw new AxiosError((error as Error).message, String(status), config, {}, response);
  }
}
