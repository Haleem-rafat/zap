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
  eventPricingType: 'free' | 'paid';
  presenterName: string;
  eventCategories: EventCategory[];
  onlineMeetLink: string;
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
