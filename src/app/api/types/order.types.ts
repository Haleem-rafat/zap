import { ILocalizedText } from '../api-types';

export interface IOrdersList {
  _id: string;
  user: User;
  status: string;
  amountTotal: number;
  currency: string;
  paymentMethod: PaymentMethod;
  generatedCode: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
}

export interface PaymentMethod {
  _id: string;
  name: ILocalizedText;
}
