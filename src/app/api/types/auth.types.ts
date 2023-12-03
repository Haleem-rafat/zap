import { IStartupName } from './profile.types';

export enum ERole {
  SUPERADMIN = 'SUPERADMIN',
  SUBADMIN = 'SUBADMIN',
}

export interface ILoginData {
  _id: string;
  email: string;
  startup: IStartupName;
  hasResponses: boolean;

  updatedAt?: string;
  accessToken: string;
  refreshToken: string;
  sessionId: string;
  iat: number;
  exp: number;
}
export interface IVerifyForgetEmailData {
  accessToken: string;
}

export interface ILoginResponseData {
  _id: string;
  email: string;

  startup: IStartupName;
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
  role: ERole;
  iat: number;
  exp: number;
}
