import { IOption } from '@UI/MainSelect/MinaSelect';
import { ILocalizedText } from '../api-types';
import { ICategoryList } from './category.types';

export interface IProductListItems {
  _id: string;
  title: ILocalizedText;
  description: ILocalizedText;
  currency: string;
  price: number;
  images: string[];
  quantityInStock: number;
  weight: number;
  weightUnit: string;
  category: ICategoryList;
  brand: Ibrand;
  applicationSite: IApplicationSite;
  degreeOfPenetration: IDegreeOfPenetration;
  ingredients: IIngredient[];
  dynamicLink: string;
  createdAt: string;
  video?: string;
  hyperLink?: string;
  isArchived: boolean;
  protocol: IProtocol;
  manufacturer: IManufacturer;
  recommendedTypes: IRecommendedType[];
}

export interface IApplicationSite {
  _id: string;
  name: ILocalizedText;
}

export interface IDegreeOfPenetration {
  _id: string;
  name: ILocalizedText;
}

export interface IIngredient {
  _id: string;
  name: ILocalizedText;
}
export interface Ibrand {
  _id: string;
  name: ILocalizedText;
}
export interface IProtocol {
  _id: string;
  name: string;
}

export interface IManufacturer {
  _id: string;
  name: string;
}

export interface IRecommendedType {
  _id: string;
  name: string;
}

export interface IProductStoredData {
  titleEn?: string;
  titleAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  price?: number;
  quantityInStock?: number;
  weight?: number;
  weightUnit?: string;
  currency?: { label: string; value: string };
  images?: string[];
  video?: string;
  hyperLink?: string;

  applicationSite?: IOption;
  brand?: IOption;
  degreeOfPenetration?: IOption;
  ingredients?: IOption[];
  protocol?: IOption;
  manufacturer?: IOption;
  recommendedTypes?: IOption[];

  categoryId?: string;
}

export interface IProductBundelStoredData {
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  quantityInStock: number;
  price: number;
  currency?: { label: string; value: string };
  images?: string[];
  video?: string;
  itemProducts?: string[];
}

export interface IProductListBundle {
  _id: string;
  itemProducts: IItemProduct[];
  title: ILocalizedText;
  description: ILocalizedText;
  currency: string;
  price: number;
  images: string[];
  quantityInStock: number;
  isArchived: boolean;
  isArchivedByCategory: boolean;
  isArchivedByAdmin: boolean;
  productType: string;
  dynamicLink: string;
  createdAt: string;
  isInOffer: boolean;
  appliedOffer?: IAppliedOffer;
  video?: string;
}

export interface IItemProduct {
  _id: string;
  title: ILocalizedText;
  images: string[];
  productType: string;
}

export interface IAppliedOffer {
  discount: number;
  discountType: string;
  name: string;
  priceAfterDiscount: number;
}

export interface IProductStock {
  _id: string;
  title: ILocalizedText;
  currency: string;
  price: number;
  quantityInStock: number;
  isInOffer: boolean;
  priceAfterDiscount?: number;
  discount?: number;
  discountType?: string;
}

export interface ICategoryRevenue {
  _id: string;
  name: ILocalizedText;
  totalRevenue: number;
}

export interface IProductPaymentMethods {
  _id: string;
  name: ILocalizedText;
  discount: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  userTypes: string[];
  method: string;
  paymentTerms: PaymentTerm[];
}

export interface PaymentTerm {
  duration: number;
  discount: number;
  durationType: string;
}
