import { IOption } from '@UI/MainSelect/MinaSelect';
import { ILocalizedText } from '../api-types';
import { ICategoryList } from './category.types';

export interface IProductList {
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

export interface IProductStoredData {
  titleEn?: string;
  titleAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  price?: number;
  quantityInStock?: number;
  weight?: number;
  weightUnit?: string;
  currency?: string;
  images?: string[];
  video?: string;
  hyperLink?: string;

  applicationSite?: IOption;
  brand?: IOption;
  degreeOfPenetration?: IOption;
  ingredients?: IOption[];

  categoryId?: string;
}
