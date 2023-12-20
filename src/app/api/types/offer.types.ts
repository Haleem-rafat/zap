export interface IOfferData {
  expiryDate: string;
  startDate: string;
  products?: string[];
  name: string;
  discount: number;
  discountType: { label: string; value: string };
}
