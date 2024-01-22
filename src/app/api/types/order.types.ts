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

  email?: string;
  phoneNumber?: string;
  username?: string;
}

export interface PaymentMethod {
  _id: string;
  name: ILocalizedText;
  discount?: number;
}

export interface IOrderById {
  _id: string;
  user: User;
  address: Address;
  status: string;
  shippingFees: number;
  amountTotal: number;
  amountSubTotal: number;
  currency: string;
  paymentMethod: PaymentMethod;
  orderedProducts: OrderedProduct[];
  generatedCode: string;
  createdAt: string;
}

export interface Address {
  location: Location;
  name: string;
  street: string;
  buildingNumber: string;
  phoneNumber: string;
  label: string;
  addressType: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderedProduct {
  product: Product;
  quantity: number;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  title: ILocalizedText;
  currency: string;
  price: number;
  images: string[];
  quantityInStock: number;
  productType: string;
  isInOffer: boolean;
  priceAfterDiscount: number;
  weight?: number;
  weightUnit?: string;
  category?: string;
}

export interface ITotalRevenu {
  totalOrders: number;
  totalRevenue: number;
  date: string;
}

export interface IOrderVolume {
  price: any;
  title: ILocalizedText;
  images: string[];
  currency: string;
  totalSales: number;
  _id: string;
}

export interface ITopOrderProducts {
  title: ILocalizedText;
  currency: string;
  totalRevenue: number;
  totalSales: number;
  _id: string;
}
