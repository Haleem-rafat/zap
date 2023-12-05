import { IRoleList } from './role.types';

export interface IadminList {
  _id: string;
  role: IRoleList;
  email: string;
  firstName: string;
  lastName: string;
  status: string;
}
