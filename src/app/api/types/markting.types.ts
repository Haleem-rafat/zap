export interface IMarktingService {
  _id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  itemsOffered: string[];
  marketingServiceCategory: MarketingServiceCategory;
  marketingServiceSubCategory: MarketingServiceSubCategory;
  createdAt: string;
}

export interface MarketingServiceCategory {
  _id: string;
  name: string;
  pictureUrl: string;
}

export interface MarketingServiceSubCategory {
  _id: string;
  name: string;
  pictureUrl: string;
  marketingServiceCategory?: {
    _id: string;
    name: string;
  };
}

export interface IMarketingRequest {
  _id: string;
  marketingService: MarketingService;
  user: User;
  brief: string;
  status: string;
  deletedAt: any;
  suspendedAt: any;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface MarketingService {
  id: string;
  title: string;
  price: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber: string;
  username: string;
}
