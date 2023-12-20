import { LocalizedMessage } from './auth.types';

export interface IOfferData {
  expiryDate: string;
  startDate: string;
  products?: string[];
  name: string;
  discount: number;
  discountType: { label: string; value: string };
}

export interface IOfferList {
  _id: string;
  name: string;
  expiryDate: string;
  startDate: string;
  discountType: string;
  discount: number;
  createdAt: string;
}

export interface IOfferProduct {
  discount: number;
  discountType: string;
  priceAfterDiscount: number;
  _id: string;
  title: LocalizedMessage;
  description: LocalizedMessage;
  currency: string;
  price: number;
  images: string[];
}
