export enum ROUTES {
  MAIN = '/',

  // forbidden
  FORBIDDEN = '/forbidden',

  //----------------- auth------------------//
  SIGNIN = '/auth/sign-in',
  FORGOTPASSWORD = '/auth/forget-password',
  VERIFICATION = '/auth/Verification',
  RESETPASSWORD = '/auth/Reset-password',
  //--------------------------------------//

  //----------------- dashboard------------------//
  // supplies
  SUPPLIES_DASHBOARD = '/supplies/dashboard',
  SUPPLIES_USERS = '/supplies/users',
  SUPPLIES_USER_DETAILS = '/supplies/users/:userId',
  SUPPLIES_CLINICS = '/supplies/clinics',
  SUPPLIES_CLINICS_DETAILS = '/supplies/clinics/:clinicsId',
  SUPPLIES_ORDERS = '/supplies/orders',
  SUPPLIES_ORDERS_DETAILS = '/supplies/orders/:orderId',
  SUPPLIES_CATEGORY = '/supplies/category',
  SUPPLIES_PRODUCT = '/supplies/product',
  SUPPLIES_PRODUCT_BUNDLE_DETAILS = '/supplies/product/bundle-Details/:productId',
  SUPPLIES_OFFERS = '/supplies/offers',
  SUPPLIES_OFFERS_DETAILS = '/supplies/offers/details/:offerId',

  // event
  EVENT_CATEGORY = '/event/category',
  EVENT_EVENT_LIST = '/event/event-list',
  EVENT_EVENT_DETAILS = '/event/event-list/:eventId',

  // Marketing
  MARKETING_CATEGORY = '/marketing/category-list',
  MARKETING_SUB_CATEGORY = '/marketing/sub-category-list',
  MARKETING_SERVICE = '/marketing/service',
  MARKETING_REQUEST = '/marketing/request',
  MARKETING_REQUEST_DETAILS = '/marketing/request/:requestId',

  // Management
  ROLES = '/roles',
  ADMINS = '/admins',
  SETTING = '/setting',
  //--------------------------------------//

  // mobile paymnet screen
  MOBILE_SUCCESS = '/mobile/7amo7naka/payment-success',
  MOBILE_FAILD = '/mobile/7amo7naka/payment-faild',
  //--------------------------------------//

  // landing page
  HOME_LANDINGPAGE = '/landing-page',
}
