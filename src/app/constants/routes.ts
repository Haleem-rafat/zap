export enum ROUTES {
  MAIN = '/',

  // forbidden
  FORBIDDEN = '/forbidden',

  // auth
  SIGNIN = '/auth/sign-in',
  FORGOTPASSWORD = '/auth/forget-password',
  VERIFICATION = '/auth/Verification',
  RESETPASSWORD = '/auth/Reset-password',

  // dashboard
  DASHBOARD = '/dashboard',
  USERS = '/users',
  USER_DETAILS = '/users/:userId',
  CLINICS = '/clinics',
  CLINICS_DETAILS = '/clinics/:clinicsId',
  ORDERS = '/orders',
  ORDERS_DETAILS = '/orders/:orderId',
  CATEGORY = '/category',
  PRODUCT = '/product',
  PRODUCT_BUNDLE_DETAILS = '/product/bundle-Details/:productId',
  OFFERS = '/offers',
  OFFERS_DETAILS = '/offers/details/:offerId',
  EVENT = '/event',

  ROLES = '/roles',
  ADMINS = '/admins',
  SETTING = '/setting',

  // mobile paymnet screen
  MOBILE_SUCCESS = '/mobile/7amo7naka/payment-success',
  MOBILE_FAILD = '/mobile/7amo7naka/payment-faild',
}
