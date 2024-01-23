export interface IProfile {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  permissions: Permissions;
  role: Role;
  status: string;
  profilePictureUrl: string;
}

export interface Permissions {
  admins: Admins;
  adminRoles: AdminRoles;
  appVersions: AppVersions;
  users: Users;
  clinics: Clinics;
  products: Products;
  categories: Categories;
  orders: Orders;
  cities: Cities;
  countries: Countries;
}

export interface Admins {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface AdminRoles {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface AppVersions {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Users {
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Clinics {
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Products {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Categories {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Orders {
  read: boolean;
  update: boolean;
}

export interface Cities {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Countries {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface Role {
  _id: string;
  name: string;
}

export interface LocalizedMessage {
  en: string;
  ar: string;
}
