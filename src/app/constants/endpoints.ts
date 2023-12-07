export enum EAPI {
  // auth
  REFRESH_TOKEN = '/admins/admin/auth/private-auth/refresh-token',
  LOGIN = '/admins/admin/auth/public/login-email',
  FORGET_PASSWORD = '/admins/admin/auth/public/forget-password',
  VERIFY_FORGET_PASSWORD_EMAIl = '/admins/admin/auth/public/verify-forget-password-email',
  RESET_PASSWORD = '/admins/admin/auth/private-auth/reset-password',

  // admin
  ADMIN = '/admins/admin/admin',

  // roles
  ROLES = '/admins/admin/roles',
  DELETE_ROLE = '/admins/admin/roles',
  DELETE_ADMIN = 'admins/admin/admin',
  SUSPEND_ADMIN = 'admins/admin/admin/suspend',
  UNSUSPEND_ADMIN = 'admins/admin/admin/unsuspend',
}
