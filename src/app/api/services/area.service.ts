import { EAPI } from '@constants/endpoints';
import { IArea } from '@servicesTypes/area.type';
import api from '..';
import { ICustomResponse } from '../api-types';

class AreaService {
  public async contriesList(): Promise<ICustomResponse<IArea[]>> {
    const { data } = await api.get(EAPI.CONTRIES);
    return data;
  }
  public async citiesList(params): Promise<ICustomResponse<IArea[]>> {
    const { data } = await api.get(EAPI.CITIES, { params });
    return data;
  }
}

export default Object.freeze(new AreaService());
