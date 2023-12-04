export interface ILoginData {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  permissions: IPermissions;
  status: string;
  accessToken: string;
  refreshToken: string;
  iat: number;
  exp: number;
}

export interface IPermissions {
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
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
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

export interface LocalizedMessage {
  en: string;
  ar: string;
}

export interface IVerifyForgetEmailData {
  accessToken: string;
}

export interface ILoginResponseData {
  _id: string;
  email: string;

  updatedAt?: string;
  accessToken: string;
  refreshToken: string;
}

export interface IRegisterPayload {
  email: string;
  password: string;
}
export interface IRegisterData {
  _id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface IToken {
  id: number;
  username: string;
  email: string;
  iat: number;
  exp: number;
}
