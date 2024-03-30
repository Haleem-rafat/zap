import { ILocalizedText } from '../api-types';

export interface IEvantList {
  _id: string;
  createdBy: CreatedBy;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  eventType: 'virtual' | 'offline';
  media: media[];
  capacity: number;
  isOverdued: boolean;
  eventPricingType: 'free' | 'paid';
  presenterName: string;
  eventCategories: EventCategory[];
  onlineMeetLink?: string;
  placeLocation?: PlaceLocation;
  price?: number;
  currency?: string;
  totalJoined?: number;
}
export interface PlaceLocation {
  street: string;
  city: ICity;
  country: ICountry;
}
export interface PlaceLocationFrom {
  street: string;
  city: IOptions;
  country: IOptions;
}

export interface ICity {
  _id: string;
  name: ILocalizedText;
}
export interface ICountry {
  _id: string;
  name: ILocalizedText;
}

export interface CreatedBy {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface media {
  type: 'IMAGE' | 'VIDEO';
  url: string;
}

export interface EventCategory {
  _id: string;
  name: string;
  pictureUrl: string;
}

export interface IEventCategoryForm {
  startTime?: string;
  startDate: string;
  endDate: string;
  eventCategories: IOptions[];
  title: string;
  description: string;
  media: Medum[];
  capacity: number;
  eventType: IOptions;
  regionType: IOptions;
  eventPricingType: IOptions;
  price: number;
  currency: IOptions;
  presenterName: string;
  placeLocation?: PlaceLocationFrom;
  onlineMeetLink: string;
}

export interface Medum {
  type: string;
  url: string;
}
export interface IOptions {
  label: string | JSX.Element;
  value: string;
}

export interface IEvantById {
  _id: string;
  createdBy: CreatedBy;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  eventType: string;
  media: Medum[];
  capacity: number;
  eventPricingType: string;
  presenterName: string;
  eventCategories: EventCategory[];
  onlineMeetLink: string;
  isOverdued: boolean;
  price: number;
  currency: string;
  regionType: string;
  placeLocation: PlaceLocation;
  totalJoined: number;
}

export interface CreatedBy {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface Medum {
  type: string;
  url: string;
}

export interface EventCategory {
  _id: string;
  name: string;
  pictureUrl: string;
  isForSubscribedUsers: boolean;
}
