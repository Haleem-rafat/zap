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
  APP_VERSIONS = 'appVersions',
  CATEGORIES = 'categories',
  CITIES = 'cities',
  CLINICS = 'clinics',
  COUNTRIES = 'countries',
  ORDERS = 'orders',
  OFFERS = 'Offers',
  PRODUCTS = 'products',
  USERS = 'users',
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

  console.log('has permission', permissions[role][action]);
  console.log('has permission', permissions);
  return permissions[role][action];
};
