import { ELocalStorageKeys } from '@constants/keys';

export enum EPermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
}

export enum EPermissionRole {
  ADMINS = 'admins',
  ADMIN_ROLES = 'adminRoles',
  USERS = 'users',
  CLINICS = 'clinics',
  PRODUCTS = 'products',
  CATEGORIES = 'categories',
  OFFERS = 'Offers',
  ORDERS = 'orders',
  EVENTS = 'events',
  GUESTS = 'guests',
  PAYMENTMETHODS = 'paymentMethods',
  MARKTING_SERVICE_CATEGORY = 'marketingServiceCategories',
  MARKTING_SERVICE = 'marketingService',
  CITIES = 'cities',
  COUNTRIES = 'countries',
  APP_VERSIONS = 'appVersions',
  PLANS = 'plans',
}

export const usePermission = ({
  role = EPermissionRole.USERS,
  action = EPermissionAction.READ,
}: {
  role?: EPermissionRole;
  action?: EPermissionAction;
} = {}): boolean => {
  const permissionsJson = window.localStorage.getItem(ELocalStorageKeys.PERMISSIONS);

  if (!permissionsJson) {
    // Handle the case where permissions are not available in localStorage
    return false;
  }

  const permissions = JSON.parse(permissionsJson);

  if (!permissions || !permissions[role] || !permissions[role][action]) {
    // Handle the case where the role or action is not present in permissions
    return false;
  }

  return permissions[role][action];
};
