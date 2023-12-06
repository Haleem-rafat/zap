import { ILocalizedText } from '../api-types';

export interface ICategoryList {
  _id: string;
  name: ILocalizedText;
  pictureUrl: string;
  isArchived: boolean;
}
