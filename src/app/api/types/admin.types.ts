import { IRoleList } from './role.types';

export interface IadminList {
  _id: string;
  role: IRoleList;
  email: string;
  firstName: string;
  lastName: string;
  status: string;
  profilePictureUrl?: string;
}

export interface IAdminPermissions {
  adminRoles: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  admins: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  appVersions: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  categories: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  cities: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  clinics: {
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  countries: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  orders: {
    read: boolean;
    update: boolean;
  };
  products: {
    create: boolean;
    delete: boolean;
    read: boolean;
    update: boolean;
  };
  users: {
    delete: boolean;
    read: boolean;
    update: boolean;
  };
}
