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
