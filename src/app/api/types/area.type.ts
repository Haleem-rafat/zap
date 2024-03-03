import { ILocalizedText } from '../api-types';

export interface IArea {
  _id: string;
  name: ILocalizedText;
  countryCode: string;
}
