// Fake data shaped like the ZAP API responses, so the admin panel can be
// previewed without the backend. Everything comes from a fixed seed, so a
// refresh shows the same records.

let seed = 11;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const pick = <T>(list: T[]): T => list[Math.floor(rand() * list.length)];
const between = (min: number, max: number) => Math.round(min + rand() * (max - min));
const id = (prefix: string, n: number) => `${prefix}${String(n).padStart(24 - prefix.length, '0')}`;
const named = (en: string, ar: string) => ({ en, ar });

export const DAY = 24 * 60 * 60 * 1000;
export const NOW = Date.now();
const daysAgo = (n: number) => new Date(NOW - n * DAY).toISOString();
// more records in recent weeks, so the dashboard shows the platform growing
const recent = (max: number) => Math.floor(Math.pow(rand(), 1.6) * max);
const daysAhead = (n: number) => new Date(NOW + n * DAY).toISOString();

// hand-picked picsum ids (desks, laptops, cameras) so events and services
// don't show random landscapes
const studio = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 20, 26, 48, 60, 119, 160, 180];
const photo = (key: string, w = 600, h = 600) => {
  const n = [...key].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return `https://picsum.photos/id/${studio[n % studio.length]}/${w}/${h}`;
};

// products get a drawn bottle / jar / box in the ZAP palette instead of a photo
const palette = [
  ['#EEEFFC', '#5C60D6'],
  ['#E6F6F8', '#3E9FAE'],
  ['#FDF0F3', '#C2577A'],
  ['#F3F7EC', '#6C8F3B'],
  ['#FFF6E8', '#C98A2B'],
  ['#EFEFF6', '#181830'],
];
function productArt(n: number, label: string, shape: 'bottle' | 'jar' | 'box') {
  const [bg, ink] = palette[n % palette.length];
  const body = {
    bottle: `<rect x="250" y="120" width="100" height="60" rx="10" fill="${ink}"/><rect x="200" y="170" width="200" height="330" rx="40" fill="#fff" stroke="${ink}" stroke-width="6"/>`,
    jar: `<rect x="170" y="230" width="260" height="60" rx="14" fill="${ink}"/><rect x="160" y="280" width="280" height="220" rx="40" fill="#fff" stroke="${ink}" stroke-width="6"/>`,
    box: `<rect x="150" y="170" width="300" height="330" rx="18" fill="#fff" stroke="${ink}" stroke-width="6"/><path d="M150 230h300" stroke="${ink}" stroke-width="6"/>`,
  }[shape];
  const words = label.split(' ');
  const lines = [words.slice(0, 2).join(' '), words.slice(2).join(' ')].filter(Boolean);
  const text = lines
    .map(
      (line, k) =>
        `<text x="300" y="${
          400 + k * 30
        }" font-family="Nunito,Arial,sans-serif" font-size="24" font-weight="700" fill="${ink}" text-anchor="middle">${line}</text>`
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="${bg}"/><circle cx="470" cy="120" r="70" fill="${ink}" opacity=".08"/>${body}<text x="300" y="350" font-family="Nunito,Arial,sans-serif" font-size="30" font-weight="800" fill="${ink}" text-anchor="middle" letter-spacing="6">ZAP</text>${text}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
const avatar = (n: number) => `https://i.pravatar.cc/150?img=${(n % 70) + 1}`;
const doc = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

const CURRENCY = 'AED';

export const emirates = [
  'Abu Dhabi',
  'Dubai',
  'Sharjah',
  'Ajman',
  'Umm Al Quwain',
  'Ras Al Khaimah',
  'Fujairah',
];

const firstNames = [
  'Ahmed',
  'Sara',
  'Omar',
  'Layla',
  'Khalid',
  'Mariam',
  'Yousef',
  'Noura',
  'Hamdan',
  'Fatima',
  'Rashid',
  'Aisha',
  'Saeed',
  'Hessa',
  'Faisal',
  'Reem',
  'Majid',
  'Dana',
  'Tariq',
  'Salma',
];
const lastNames = [
  'Al Mansoori',
  'Al Nuaimi',
  'Haddad',
  'Al Shamsi',
  'Kareem',
  'Al Falasi',
  'Nasser',
  'Al Zaabi',
  'Saleh',
  'Al Hashimi',
  'Mahmoud',
  'Al Ketbi',
];
const person = () => `${pick(firstNames)} ${pick(lastNames)}`;
const handle = (name: string, n: number) => `${name.toLowerCase().replace(/\s+/g, '.')}${n}`;
const phone = () => `+9715${between(0, 9)}${between(1000000, 9999999)}`;

// ---------------------------------------------------------------- permissions

const crud = { create: true, read: true, update: true, delete: true };
export const permissions = {
  admins: crud,
  adminRoles: crud,
  appVersions: crud,
  users: crud,
  clinics: crud,
  products: crud,
  categories: crud,
  Offers: crud,
  offers: crud,
  orders: crud,
  events: crud,
  guests: crud,
  paymentMethods: crud,
  marketingServiceCategories: crud,
  marketingService: crud,
  cities: crud,
  countries: crud,
  plans: crud,
};

// ---------------------------------------------------------------- admins & roles

export const roles = ['Super admin', 'Operations', 'Sales', 'Content', 'Support'].map(
  (name, i) => ({
    _id: id('r0', i + 1),
    name,
    permissions,
  })
);

export const admins = [
  ['Haleem', 'Rafat', 'demo@zap.ae', 0],
  ['Mariam', 'Al Shamsi', 'mariam@zap.ae', 1],
  ['Omar', 'Haddad', 'omar@zap.ae', 1],
  ['Noura', 'Al Zaabi', 'noura@zap.ae', 2],
  ['Khalid', 'Saleh', 'khalid@zap.ae', 3],
  ['Reem', 'Kareem', 'reem@zap.ae', 4],
  ['Tariq', 'Al Ketbi', 'tariq@zap.ae', 2],
].map(([firstName, lastName, email, role], i) => ({
  _id: id('a0', i + 1),
  firstName: firstName as string,
  lastName: lastName as string,
  email: email as string,
  role: roles[role as number],
  status: i === 6 ? 'SUSPENDED' : 'ACTIVE',
  profilePictureUrl: avatar(i + 11),
  permissions,
}));

export const demoAdmin = admins[0];

// ---------------------------------------------------------------- areas

export const countries = [
  {
    _id: id('co', 1),
    name: named('United Arab Emirates', 'الإمارات العربية المتحدة'),
    countryCode: 'AE',
  },
  { _id: id('co', 2), name: named('Saudi Arabia', 'المملكة العربية السعودية'), countryCode: 'SA' },
  { _id: id('co', 3), name: named('Egypt', 'مصر'), countryCode: 'EG' },
];

const cityNames: Record<string, [string, string][]> = {
  AE: [
    ['Dubai', 'دبي'],
    ['Abu Dhabi', 'أبوظبي'],
    ['Sharjah', 'الشارقة'],
    ['Ajman', 'عجمان'],
  ],
  SA: [
    ['Riyadh', 'الرياض'],
    ['Jeddah', 'جدة'],
  ],
  EG: [
    ['Cairo', 'القاهرة'],
    ['Alexandria', 'الإسكندرية'],
  ],
};
export const cities = countries.flatMap((country, ci) =>
  cityNames[country.countryCode].map(([en, ar], i) => ({
    _id: id(`ci${ci}`, i + 1),
    name: named(en, ar),
    countryCode: country.countryCode,
    countryId: country._id,
  }))
);

// ---------------------------------------------------------------- plans & payment

export const plans = [
  [99, 1, 'month'],
  [269, 3, 'month'],
  [499, 6, 'month'],
  [899, 1, 'year'],
].map(([amount, duration, durationUnit], i) => ({
  _id: id('pl', i + 1),
  amount: amount as number,
  currency: CURRENCY,
  duration: duration as number,
  durationUnit: durationUnit as string,
}));

export const paymentMethods = [
  {
    _id: id('pm', 1),
    name: named('Credit card', 'بطاقة ائتمان'),
    discount: 5,
    method: 'card',
    userTypes: ['doctor', 'clinicOwner'],
    paymentTerms: [],
  },
  {
    _id: id('pm', 2),
    name: named('Cash on delivery', 'الدفع عند الاستلام'),
    discount: 0,
    method: 'cash',
    userTypes: ['doctor', 'clinicOwner'],
    paymentTerms: [],
  },
  {
    _id: id('pm', 3),
    name: named('Pay later', 'الدفع الآجل'),
    discount: 0,
    method: 'payLater',
    userTypes: ['clinicOwner'],
    paymentTerms: [
      { duration: 30, discount: 0, durationType: 'day' },
      { duration: 60, discount: 2, durationType: 'day' },
    ],
  },
].map((m) => ({ ...m, createdAt: daysAgo(300), updatedAt: daysAgo(20), __v: 0 }));

export const shipping = {
  _id: id('sh', 1),
  shippingFees: 25,
  freeShippingThreshold: 500,
  currency: CURRENCY,
};

export const currencies = ['AED', 'SAR', 'USD', 'EUR'];

// ---------------------------------------------------------------- clinics & users

const clinicNames = [
  'Glow Aesthetic Clinic',
  'Derma Line Center',
  'Pearl Skin Clinic',
  'Bloom Medical Spa',
  'Radiance Dermatology',
  'Silk Touch Clinic',
  'Oasis Beauty Clinic',
  'Al Noor Aesthetics',
  'Luna Skin Lab',
  'Crystal Laser Center',
  'Velvet Derma Clinic',
  'Royal Smile & Skin',
  'Desert Rose Clinic',
  'Elite Contour Clinic',
  'Marina Aesthetic House',
  'Jumeirah Skin Studio',
  'Palm Derma Care',
  'Saadiyat Wellness Clinic',
];
const streets = [
  'Sheikh Zayed Rd',
  'Al Wasl Rd',
  'Corniche St',
  'Al Khail Rd',
  'Jumeirah Beach Rd',
  'Al Maktoum St',
];
const statuses3 = ['approved', 'approved', 'approved', 'pending', 'rejected'] as const;

const ownerCount = 14;
export const clinicOwners = Array.from({ length: ownerCount }, (_, i) => {
  const name = person();
  const emirate = pick(emirates);
  return {
    _id: id('uo', i + 1),
    name,
    email: `${handle(name, i + 1)}@mail.ae`,
    username: handle(name, i + 1),
    userType: 'clinicOwner',
    role: 'clinicOwner',
    isApproved: true,
    suspendedAt: null,
    phoneNumber: phone(),
    profilePictureUrl: avatar(i + 20),
    address: { emirate, street: pick(streets) },
    createdAt: daysAgo(recent(400)),
    updatedAt: daysAgo(between(0, 5)),
    clinicsCount: 0,
    ownedClinics: [] as any[],
  };
});

export const clinics = clinicNames.map((name, i) => {
  const owner = clinicOwners[i % ownerCount];
  const emirate = i < ownerCount ? owner.address.emirate : pick(emirates);
  const coordinates = [55.1 + rand() * 0.4, 25 + rand() * 0.3];
  const status = pick([...statuses3]);
  const clinic = {
    _id: id('cl', i + 1),
    name,
    profilePictureUrl: photo(`clinic-${i}`, 300, 300),
    license: doc,
    trnDocuments: [doc],
    location: { type: 'Point', coordinates },
    website: `https://${name.toLowerCase().replace(/[^a-z]+/g, '')}.ae`,
    address: {
      _id: id('ad', i + 1),
      emirate,
      street: pick(streets),
      location: { type: 'Point', coordinates },
    },
    isApproved: status === 'approved',
    clinicAdminApproveStatus: status,
    clinicOwner: {
      _id: owner._id,
      name: owner.name,
      userType: 'clinicOwner',
      username: owner.username,
    },
    totalClinicDoctors: 0,
    preAssignedDoctors: [],
    deletedAt: null,
    suspendedAt: null,
    createdAt: daysAgo(recent(380)),
    updatedAt: daysAgo(between(0, 9)),
    __v: 0,
  };
  owner.clinicsCount += 1;
  owner.ownedClinics.push({ ...clinic, clinicOwner: owner._id });
  return clinic;
});

const doctorCount = 36;
export const doctors = Array.from({ length: doctorCount }, (_, i) => {
  const name = `Dr. ${person()}`;
  const linked = rand() > 0.4;
  const clinic = linked ? pick(clinics) : undefined;
  const adminStatus = pick([...statuses3]);
  const hasPlan = rand() > 0.35;
  const plan = pick(plans);
  const start = between(5, 200);
  if (clinic) clinic.totalClinicDoctors += 1;
  return {
    _id: id('ud', i + 1),
    name,
    email: `${handle(name.replace('Dr. ', ''), i + 1)}@mail.ae`,
    username: handle(name.replace('Dr. ', ''), i + 1),
    userType: 'doctor',
    role: 'doctor',
    doctorType: linked ? 'linkedToClinic' : 'private',
    profilePictureUrl: avatar(i + 1),
    isApproved: adminStatus === 'approved',
    suspendedAt: null,
    phoneNumber: phone(),
    dynamicLink: `https://zap.page.link/d${i + 1}`,
    address: { emirate: clinic ? clinic.address.emirate : pick(emirates), street: pick(streets) },
    assignedClinic: clinic && {
      _id: clinic._id,
      name: clinic.name,
      clinicOwner: clinic.clinicOwner,
    },
    clinicsCount: clinic ? 1 : 0,
    doctorUserAdminApproveStatus: adminStatus,
    doctorUserClinicApproveStatus: linked ? pick(['approved', 'approved', 'pending']) : 'approved',
    dhaLicenseDocuments: [doc],
    paymentMethod: { _id: paymentMethods[0]._id, name: paymentMethods[0].name, discount: 5 },
    subscriptions: hasPlan
      ? [
          {
            _id: id('sb', i + 1),
            plan,
            startDate: daysAgo(start),
            expiryDate: daysAhead(
              plan.duration * (plan.durationUnit === 'year' ? 365 : 30) - start
            ),
            status: 'active',
          },
        ]
      : [],
    createdAt: daysAgo(recent(360)),
    updatedAt: daysAgo(between(0, 4)),
  };
});

export const users = [...doctors, ...clinicOwners].sort((a, b) =>
  b.createdAt.localeCompare(a.createdAt)
);

// ---------------------------------------------------------------- catalogue

export const categories = [
  ['Skin care', 'العناية بالبشرة'],
  ['Dermal fillers', 'الفيلر'],
  ['Botox & toxins', 'البوتوكس'],
  ['Hair care', 'العناية بالشعر'],
  ['Laser consumables', 'مستلزمات الليزر'],
  ['Peels', 'التقشير'],
  ['Mesotherapy', 'الميزوثيرابي'],
  ['Clinic tools', 'أدوات العيادة'],
  ['Sun protection', 'الحماية من الشمس'],
].map(([en, ar], i) => ({
  _id: id('ca', i + 1),
  name: named(en, ar),
  pictureUrl: productArt(i, en, i % 2 ? 'jar' : 'bottle'),
  isArchived: i === 8,
}));

const option = (list: [string, string][], prefix: string) =>
  list.map(([en, ar], i) => ({ _id: id(prefix, i + 1), name: named(en, ar) }));
const plainOption = (list: string[], prefix: string) =>
  list.map((name, i) => ({ _id: id(prefix, i + 1), name }));

export const brands = option(
  [
    ['Dermalux', 'ديرمالوكس'],
    ['SkinCeuticals', 'سكين سوتيكالز'],
    ['Filorga', 'فيلورجا'],
    ['Teoxane', 'تيوكسان'],
    ['La Roche-Posay', 'لاروش بوزيه'],
  ],
  'br'
);
export const applicationSites = option(
  [
    ['Face', 'الوجه'],
    ['Body', 'الجسم'],
    ['Scalp', 'فروة الرأس'],
    ['Lips', 'الشفاه'],
  ],
  'as'
);
export const degreesOfPenetration = option(
  [
    ['Superficial', 'سطحي'],
    ['Medium', 'متوسط'],
    ['Deep', 'عميق'],
  ],
  'dp'
);
export const ingredients = option(
  [
    ['Hyaluronic acid', 'حمض الهيالورونيك'],
    ['Vitamin C', 'فيتامين سي'],
    ['Retinol', 'ريتينول'],
    ['Niacinamide', 'نياسيناميد'],
    ['Peptides', 'ببتيدات'],
    ['Glycolic acid', 'حمض الجليكوليك'],
  ],
  'in'
);
export const protocols = plainOption(
  ['Anti-ageing', 'Acne care', 'Pigmentation', 'Hydration', 'Post-procedure'],
  'pr'
);
export const manufacturers = plainOption(
  ['Galderma', 'Allergan', 'Merz', "L'Oréal", 'Teoxane SA'],
  'mf'
);
export const recommendationTypes = plainOption(
  ['Dry skin', 'Oily skin', 'Sensitive skin', 'All skin types'],
  'rt'
);

const productNames: [string, string][] = [
  ['Hydra Boost Serum', 'سيروم الترطيب'],
  ['Vitamin C Brightening Serum', 'سيروم فيتامين سي'],
  ['Retinol Night Cream', 'كريم الريتينول الليلي'],
  ['Soothing Recovery Balm', 'بلسم التهدئة'],
  ['SPF 50 Mineral Shield', 'واقي شمس SPF 50'],
  ['Glycolic Peel 30%', 'تقشير الجليكوليك 30%'],
  ['Lip Filler 1ml', 'فيلر الشفاه 1 مل'],
  ['Deep Line Filler 1ml', 'فيلر الخطوط العميقة'],
  ['Botulinum Toxin 100u', 'بوتوكس 100 وحدة'],
  ['Hair Growth Ampoules', 'أمبولات نمو الشعر'],
  ['Meso Cocktail Kit', 'مجموعة الميزو'],
  ['Niacinamide Clarifying Toner', 'تونر النياسيناميد'],
  ['Peptide Eye Cream', 'كريم العين بالببتيد'],
  ['Laser Cooling Gel 500ml', 'جل التبريد بالليزر'],
  ['Sterile Cannula Pack', 'عبوة كانيولا معقمة'],
  ['Microneedling Cartridges', 'خراطيش الميكرونيدلنج'],
  ['Calming Sheet Masks x10', 'أقنعة مهدئة 10 قطع'],
  ['Barrier Repair Cleanser', 'غسول إصلاح الحاجز'],
  ['Pigment Corrector Cream', 'كريم تصحيح التصبغ'],
  ['Scalp Detox Shampoo', 'شامبو تنظيف فروة الرأس'],
  ['Collagen Booster Ampoules', 'أمبولات الكولاجين'],
  ['Post Laser Repair Cream', 'كريم ما بعد الليزر'],
];

const productCategory = (i: number) =>
  categories[[0, 0, 0, 0, 8, 5, 1, 1, 2, 3, 6, 0, 0, 4, 7, 7, 0, 0, 0, 3, 6, 4][i] ?? 0];

export const items = productNames.map(([en, ar], i) => {
  const price = between(6, 90) * 5;
  const category = productCategory(i);
  return {
    _id: id('pi', i + 1),
    productType: 'item',
    title: named(en, ar),
    description: named(
      `${en} for professional clinic use. Dermatologist tested and suitable for in-clinic treatments and home care plans.`,
      `${ar} للاستخدام المهني في العيادات. مختبر من أطباء الجلدية ومناسب للعلاجات داخل العيادة والعناية المنزلية.`
    ),
    currency: CURRENCY,
    price,
    images: [
      productArt(
        i,
        en,
        /cream|balm|gel/i.test(en)
          ? 'jar'
          : /pack|kit|masks|cartridges/i.test(en)
          ? 'box'
          : 'bottle'
      ),
      productArt(i + 1, en, 'box'),
    ],
    quantityInStock: between(0, 240),
    weight: pick([30, 50, 100, 200, 500]),
    weightUnit: pick(['ml', 'g']),
    category,
    brand: pick(brands),
    applicationSite: pick(applicationSites),
    degreeOfPenetration: pick(degreesOfPenetration),
    ingredients: [pick(ingredients), pick(ingredients)].filter((v, k, a) => a.indexOf(v) === k),
    protocol: pick(protocols),
    manufacturer: pick(manufacturers),
    recommendedTypes: [pick(recommendationTypes)],
    dynamicLink: `https://zap.page.link/p${i + 1}`,
    hyperLink: '',
    video: '',
    isArchived: i === 21,
    isArchivedByCategory: category.isArchived,
    isArchivedByAdmin: i === 21,
    isInOffer: false,
    appliedOffer: undefined as any,
    priceAfterDiscount: price,
    createdAt: daysAgo(recent(300)),
  };
});

const bundleNames: [string, string, number[]][] = [
  ['Glow Starter Kit', 'مجموعة النضارة', [0, 1, 4]],
  ['Anti-Ageing Clinic Pack', 'مجموعة مكافحة الشيخوخة', [2, 12, 20]],
  ['Acne Care Protocol', 'بروتوكول علاج حب الشباب', [5, 11, 17]],
  ['Post Laser Recovery Set', 'مجموعة التعافي بعد الليزر', [3, 13, 21]],
  ['Hair Restoration Bundle', 'مجموعة استعادة الشعر', [9, 19, 10]],
  ['Filler Essentials Box', 'صندوق أساسيات الفيلر', [6, 7, 14]],
];

export const bundles = bundleNames.map(([en, ar, parts], i) => {
  const itemProducts = parts.map((n) => items[n]);
  const price = Math.round(itemProducts.reduce((sum, p) => sum + p.price, 0) * 0.85);
  return {
    _id: id('pb', i + 1),
    productType: 'bundle',
    title: named(en, ar),
    description: named(
      `A ready-made ${en.toLowerCase()} that bundles ${
        itemProducts.length
      } best sellers at a lower price.`,
      `${ar} جاهزة تضم ${itemProducts.length} من المنتجات الأكثر مبيعاً بسعر أقل.`
    ),
    currency: CURRENCY,
    price,
    images: [productArt(i + 2, en, 'box')],
    quantityInStock: between(5, 80),
    itemProducts: itemProducts.map((p) => ({
      _id: p._id,
      title: p.title,
      images: p.images,
      productType: 'item',
    })),
    isArchived: false,
    isArchivedByCategory: false,
    isArchivedByAdmin: false,
    isInOffer: false,
    appliedOffer: undefined as any,
    priceAfterDiscount: price,
    dynamicLink: `https://zap.page.link/b${i + 1}`,
    video: '',
    createdAt: daysAgo(recent(200)),
  };
});

export const products = [...items, ...bundles];

// ---------------------------------------------------------------- offers

const offerSeeds: [string, string, number, number, number][] = [
  ['White Friday', 'percentage', 20, -10, 15],
  ['Ramadan Glow', 'percentage', 15, -3, 25],
  ['Clinic Restock', 'fixedAmount', 50, -20, 40],
  ['Summer Shield', 'percentage', 10, -120, -60],
  ['New Year Kickoff', 'fixedAmount', 30, -340, -300],
  ['National Day', 'percentage', 25, -30, 5],
];

const discounted = (price: number, discountType: string, discount: number) =>
  Math.max(
    0,
    discountType === 'percentage' ? Math.round(price * (1 - discount / 100)) : price - discount
  );

export const offers = offerSeeds.map(([name, discountType, discount, from, to], i) => ({
  _id: id('of', i + 1),
  name,
  discountType,
  discount,
  startDate: new Date(NOW + from * DAY).toISOString(),
  expiryDate: new Date(NOW + to * DAY).toISOString(),
  createdAt: new Date(NOW + (from - 3) * DAY).toISOString(),
  products: [] as string[],
}));

// put a few products on each offer and mark the ones in an active offer
offers.forEach((offer, i) => {
  const pool = i % 2 ? bundles : items;
  offer.products = [0, 1, 2, 3].map((k) => pool[(i * 3 + k) % pool.length]._id);
});
export const isOfferActive = (offer: (typeof offers)[number]) =>
  new Date(offer.expiryDate).getTime() > NOW && new Date(offer.startDate).getTime() <= NOW;
offers.filter(isOfferActive).forEach((offer) => {
  offer.products.forEach((productId) => {
    const product: any = products.find((p) => p._id === productId);
    if (!product || product.isInOffer) return;
    product.isInOffer = true;
    product.priceAfterDiscount = discounted(product.price, offer.discountType, offer.discount);
    product.appliedOffer = {
      name: offer.name,
      discount: offer.discount,
      discountType: offer.discountType,
      priceAfterDiscount: product.priceAfterDiscount,
    };
  });
});

export const offerProduct = (offer: (typeof offers)[number], product: any) => ({
  ...product,
  discount: offer.discount,
  discountType: offer.discountType,
  priceAfterDiscount: discounted(product.price, offer.discountType, offer.discount),
});

// ---------------------------------------------------------------- orders

const orderStatuses = [
  'pendingAdminConfirmation',
  'pendingAdminConfirmation',
  'confirmed',
  'processed',
  'readyForShipment',
  'outForDelivery',
  'delivered',
  'delivered',
  'delivered',
  'rejected',
];

const buyers = [...doctors, ...clinicOwners];

export const orders = Array.from({ length: 240 }, (_, i) => {
  const buyer = pick(buyers);
  const age = i < 2 ? 0 : recent(365);
  const lines = Array.from({ length: between(1, 4) }, () => pick(products)).filter(
    (p, k, a) => a.indexOf(p) === k
  );
  const orderedProducts = lines.map((p: any, k) => ({
    _id: id(`ol${i % 10}`, i * 10 + k),
    quantity: between(1, 6),
    createdAt: daysAgo(age),
    updatedAt: daysAgo(age),
    product: {
      id: p._id,
      title: p.title,
      currency: CURRENCY,
      price: p.price,
      images: p.images,
      quantityInStock: p.quantityInStock,
      productType: p.productType,
      isInOffer: p.isInOffer,
      priceAfterDiscount: p.priceAfterDiscount,
      weight: p.weight,
      weightUnit: p.weightUnit,
      category: p.category?.name?.en,
    },
  }));
  const amountSubTotal = orderedProducts.reduce(
    (sum, line) => sum + line.product.priceAfterDiscount * line.quantity,
    0
  );
  const shippingFees = amountSubTotal >= shipping.freeShippingThreshold ? 0 : shipping.shippingFees;
  const method = pick(paymentMethods);
  const status =
    age > 10 ? pick(['delivered', 'delivered', 'delivered', 'rejected']) : pick(orderStatuses);
  const createdAt = new Date(NOW - age * DAY - between(0, 20) * 3600 * 1000).toISOString();
  return {
    _id: id('or', i + 1),
    generatedCode: '',
    user: {
      id: buyer._id,
      name: buyer.name,
      email: buyer.email,
      phoneNumber: buyer.phoneNumber,
      username: buyer.username,
    },
    status,
    amountSubTotal,
    shippingFees,
    amountTotal: amountSubTotal + shippingFees,
    currency: CURRENCY,
    paymentMethod: { _id: method._id, name: method.name, discount: method.discount },
    orderedProducts,
    address: {
      _id: id('oa', i + 1),
      name: buyer.name,
      label: pick(['Clinic', 'Home', 'Warehouse']),
      addressType: pick(['clinic', 'home']),
      street: `${pick(streets)}, ${buyer.address.emirate}`,
      buildingNumber: String(between(1, 220)),
      phoneNumber: buyer.phoneNumber,
      location: { type: 'Point', coordinates: [55.1 + rand() * 0.4, 25 + rand() * 0.3] },
      createdAt,
      updatedAt: createdAt,
    },
    createdAt,
  };
})
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .map((order, i, all) => ({ ...order, generatedCode: `ZAP-${10240 + (all.length - i) * 7}` }));

// ---------------------------------------------------------------- events

export const eventCategories = [
  ['Workshops', false],
  ['Conferences', false],
  ['Masterclasses', true],
  ['Webinars', false],
  ['Networking', true],
].map(([name, isForSubscribedUsers], i) => ({
  _id: id('ec', i + 1),
  name: name as string,
  pictureUrl: photo(`event-cat-${i}`, 300, 300),
  isForSubscribedUsers: isForSubscribedUsers as boolean,
}));

const eventSeeds: [string, string, number, string][] = [
  ['Advanced Filler Techniques', 'Dr. Sara Haddad', 12, 'offline'],
  ['Laser Safety for Clinics', 'Dr. Omar Al Shamsi', 5, 'virtual'],
  ['Arab Aesthetics Summit 2026', 'ZAP Team', 30, 'offline'],
  ['Building Your Clinic on Instagram', 'Layla Kareem', -4, 'virtual'],
  ['Botox Masterclass', 'Dr. Khalid Saleh', 20, 'offline'],
  ['Skin Barrier Science', 'Dr. Noura Al Zaabi', 2, 'virtual'],
  ['Clinic Owners Meetup', 'ZAP Team', -15, 'offline'],
  ['Chemical Peels in Practice', 'Dr. Reem Nasser', 45, 'offline'],
  ['Hair Restoration Today', 'Dr. Faisal Mahmoud', -30, 'virtual'],
];

const uae = countries[0];
const uaeCities = cities.filter((c) => c.countryCode === 'AE');

export const events = eventSeeds.map(([title, presenterName, startIn, eventType], i) => {
  const paid = i % 3 !== 1;
  const city = uaeCities[i % uaeCities.length];
  const start = new Date(NOW + startIn * DAY);
  start.setHours(18, 0, 0, 0);
  const capacity = pick([40, 60, 100, 150, 300]);
  return {
    _id: id('ev', i + 1),
    createdBy: {
      _id: demoAdmin._id,
      email: demoAdmin.email,
      firstName: demoAdmin.firstName,
      lastName: demoAdmin.lastName,
    },
    title,
    description: `${title} — a hands-on session for doctors and clinic teams, with live demos, Q&A and a certificate of attendance.`,
    presenterName,
    startDate: start.toISOString(),
    endDate: new Date(start.getTime() + (i === 2 ? 2 * DAY : 3 * 3600 * 1000)).toISOString(),
    eventType,
    regionType: pick(['UAE', 'Regional', 'International', 'National']),
    media: [
      { type: 'IMAGE', url: photo(`event-${i}`, 900, 500) },
      { type: 'IMAGE', url: photo(`event-${i}-b`, 900, 500) },
    ],
    capacity,
    totalJoined: startIn < 0 ? capacity - between(0, 10) : between(5, capacity - 5),
    isOverdued: startIn < 0,
    eventPricingType: paid ? 'paid' : 'free',
    price: paid ? pick([150, 250, 450, 900]) : 0,
    currency: CURRENCY,
    eventCategories: [eventCategories[i % eventCategories.length]],
    onlineMeetLink: eventType === 'virtual' ? `https://meet.zap.ae/${i + 1}` : '',
    placeLocation:
      eventType === 'offline'
        ? {
            street: pick(streets),
            city: { _id: city._id, name: city.name },
            country: { _id: uae._id, name: uae.name },
          }
        : undefined,
  };
});

// ---------------------------------------------------------------- marketing

export const marketingCategories = ['Social media', 'Branding', 'Photography', 'Advertising'].map(
  (name, i) => ({
    _id: id('mc', i + 1),
    name,
    pictureUrl: photo(`mk-cat-${i}`, 300, 300),
  })
);

const subSeeds: [string, number][] = [
  ['Instagram management', 0],
  ['TikTok content', 0],
  ['Logo & identity', 1],
  ['Clinic website', 1],
  ['Before / after shoots', 2],
  ['Clinic tour video', 2],
  ['Google ads', 3],
  ['Meta ads', 3],
];
export const marketingSubCategories = subSeeds.map(([name, c], i) => ({
  _id: id('ms', i + 1),
  name,
  pictureUrl: photo(`mk-sub-${i}`, 300, 300),
  marketingServiceCategory: { _id: marketingCategories[c]._id, name: marketingCategories[c].name },
}));

const serviceSeeds: [string, number, number, string[]][] = [
  ['Monthly Instagram plan', 0, 2500, ['12 posts', '8 stories', 'Monthly report']],
  ['Reels starter pack', 1, 1800, ['6 reels', 'Script writing', 'Editing']],
  ['Clinic brand identity', 2, 6500, ['Logo', 'Colour palette', 'Brand guide']],
  ['One-page clinic website', 3, 4200, ['Design', 'Booking form', 'Hosting for 1 year']],
  ['Results photo session', 4, 1500, ['Half-day shoot', '30 edited photos']],
  ['Clinic tour film', 5, 3800, ['60s film', 'Drone shots', 'Music licence']],
  ['Google ads launch', 6, 2200, ['Campaign setup', 'Keywords', '30-day tuning']],
  ['Meta ads booster', 7, 2000, ['Audience setup', '3 creatives', 'Weekly report']],
  ['Ramadan campaign', 0, 3200, ['Content calendar', '15 posts', 'Paid boost']],
];
export const marketingServices = serviceSeeds.map(([title, sub, price, itemsOffered], i) => {
  const subCategory = marketingSubCategories[sub];
  const category = marketingCategories.find(
    (c) => c._id === subCategory.marketingServiceCategory._id
  )!;
  return {
    _id: id('sv', i + 1),
    title,
    description: `${title} by the ZAP marketing team, made for clinics that want more bookings without hiring in-house.`,
    price,
    currency: CURRENCY,
    images: [photo(`service-${i}`, 800, 500), photo(`service-${i}-b`, 800, 500)],
    itemsOffered,
    marketingServiceCategory: category,
    marketingServiceSubCategory: subCategory,
    createdAt: daysAgo(between(10, 200)),
  };
});

export const marketingRequests = Array.from({ length: 22 }, (_, i) => {
  const buyer = pick(buyers);
  const service = pick(marketingServices);
  const createdAt = daysAgo(between(0, 90));
  return {
    _id: id('mq', i + 1),
    marketingService: service,
    user: {
      id: buyer._id,
      name: buyer.name,
      email: buyer.email,
      phoneNumber: buyer.phoneNumber,
      username: buyer.username,
    },
    brief: `We would like help with ${service.title.toLowerCase()} for our clinic in ${
      buyer.address.emirate
    }. Our audience is mostly women aged 25–45 and we want to launch before the end of the month.`,
    status: i < 5 ? 'received' : pick(['received', 'open', 'inProgress', 'close', 'close']),
    deletedAt: null,
    suspendedAt: null,
    createdAt,
    updatedAt: createdAt,
    __v: 0,
  };
}).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
