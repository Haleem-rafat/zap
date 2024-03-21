/* eslint-disable no-unused-vars */
export enum EAPI {
  // auth
  REFRESH_TOKEN = '/admins/admin/auth/private-auth/refresh-token',
  LOGIN = '/admins/admin/auth/public/login-email',
  FORGET_PASSWORD = '/admins/admin/auth/public/forget-password',
  VERIFY_FORGET_PASSWORD_EMAIl = '/admins/admin/auth/public/verify-forget-password-email',
  RESET_PASSWORD = '/admins/admin/auth/private-auth/reset-password',
  //----------------------------------------------------------------------------------------------------------//

  // admin
  ADMIN = '/admins/admin/admin',
  UPDATE_ADMIN = '/admins/admin/profile',
  DELETE_ADMIN = 'admins/admin/admin',
  SUSPEND_ADMIN = 'admins/admin/admin/suspend',
  UNSUSPEND_ADMIN = 'admins/admin/admin/unsuspend',
  //----------------------------------------------------------------------------------------------------------//

  // roles
  ROLES = '/admins/admin/roles',
  DELETE_ROLE = '/admins/admin/roles',
  //----------------------------------------------------------------------------------------------------------//

  // plans
  PLANS = '/subscriptions/admin/plans',
  //----------------------------------------------------------------------------------------------------------//

  // dashboard analytics
  PRODUCT_ANALYTICS_GROWTH = '/products/admin/analytics/product-growth',
  ORDER_ANALYTICS_GROWTH = '/orders/admin/analytics/order-growth',
  DOCTOR_ANALYTICS_GROWTH = '/users/admin/analytics/doctor-growth',
  CLINICS_ANALYTICS_GROWTH = '/clinics/admin/analytics/clinic-growth',
  ORDER_REVENUE = '/orders/admin/analytics/order-revenue',
  ORDER_PRODUCT_VOLUME = '/orders/admin/analytics/order-product-volume',
  PRODUCT_STOCK = '/products/admin/analytics/product-stock',
  TOP_ORDER_PRODUCT = '/orders/admin/analytics/top-order-products',
  CATEGORY_REVENUE = '/products/admin/analytics/category-revenue',
  //----------------------------------------------------------------------------------------------------------//

  // users
  USERS = '/users/admin/users',
  USERS_DOCTOR = '/users/admin/doctors',
  //----------------------------------------------------------------------------------------------------------//

  // Clinics
  CLINICS = '/clinics/admin/clinics',
  //----------------------------------------------------------------------------------------------------------//

  // orders
  ORDER = '/orders/admin/orders',
  //----------------------------------------------------------------------------------------------------------//

  // category
  CATEGORY = '/products/admin/category',
  ARCHIVE_CATEGORY = '/products/admin/category/archive',
  UN_ARCHIVE_CATEGORY = '/products/admin/category/unarchive',
  CATEGORY_PRE_SIGNED_URL = '/products/admin/category/pre-signed-url',
  //----------------------------------------------------------------------------------------------------------//

  // product
  PRODUCT = '/products/admin/product',
  PRODUCT_ITEMS = '/products/admin/product/item',
  PRODUCT_BUNDLE = '/products/admin/product/bundle',
  PRODUCT_DETAILS = '/products/admin/product/details',
  PRODUCT_ARCHIVE = '/products/admin/product/archive',

  PRODUCT_UN_ARCHIVE = '/products/admin/product/unarchive',

  PRODUCT_PRE_SIGNED_URL = '/products/admin/product/pre-signed-url',
  PRODUCT_PAYMENT_METHOD = '/products/admin/payment-methods',
  PRODUCT_SHIPPING = '/products/admin/shipping',

  PRODUCT_CURRENIES = '/products/admin/payment-methods/supported-currencies',

  // other options in add product
  BRAND = '/products/admin/brand',
  APPLICATION_SITE = '/products/admin/application-Site',
  DEGREE_OF_PENTRATION = '/products/admin/degree-of-penetration',
  INGREDIENT = '/products/admin/ingredient',
  PROTOCOLS = '/products/admin/protocols',
  MANUFACTURERS = '/products/admin/manufacturers',
  RECOMMENDATIONTYPES = '/products/admin/recommendationTypes',
  //----------------------------------------------------------------------------------------------------------//

  // offer
  OFFERS = '/products/admin/offers',
  //----------------------------------------------------------------------------------------------------------//

  // events
  EVENT = '/events/admin/events',
  EVENT_MEDIA_PRE_SIGNED_URL = '/events/admin/events/pre-signed-url',

  EVENT_CATEGORY = '/events/admin/event-categories',
  EVENT_CATEGORY_PRE_SIGNED_URL = '/events/admin/event-categories/pre-signed-url',

  EVENT_SUB_CATEGORY = '/events/admin/event-categories/subcategories',
  //----------------------------------------------------------------------------------------------------------//

  // markting
  MARKTING_CATEGORY = '/marketingservices/admin/marketingservice-categories',
  MARKTING_CATEGORY_PRE_SIGNED_URL = '/marketingservices/admin/marketingservice-categories/pre-signed-url/categories',

  MARKTING_SUB_CATEGORY = '/marketingservices/admin/marketingservice-categories/subcategories',
  MARKTING_SUB_CATEGORY_PRE_SIGNED_URL = '/marketingservices/admin/marketingservice-categories/pre-signed-url/subcategories',

  MARKTING_SERVICE = '/marketingservices/admin/marketingservices',
  MARKTING_SERVICE_PRE_SIGNED_URL = '/marketingservices/admin/marketingservices/pre-signed-url',

  MARKTING_REQUESTS = '/marketingservices/admin/marketingservice-requests',
  MARKTING_REQUESTS_DETAILS = '/marketingservices/admin/marketingservice-requests/details',
  MARKTING_REQUESTS_ACCEPT = '/marketingservices/admin/marketingservice-requests/accept',
  MARKTING_REQUESTS_REJECT = '/marketingservices/admin/marketingservice-requests/reject',
  //----------------------------------------------------------------------------------------------------------//

  // areas
  CONTRIES = '/areas/admin/countries',
  CITIES = '/areas/admin/cities',
  //----------------------------------------------------------------------------------------------------------//
}
