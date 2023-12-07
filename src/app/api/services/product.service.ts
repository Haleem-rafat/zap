import { EAPI } from '@constants/endpoints';
import { IRoleList } from '@servicesTypes/role.types';
import * as Yup from 'yup';
import api from '..';
import { ICustomResponse } from '../api-types';

class ProductService {
  public async productList(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.PRODUCT, { params });
    return data;
  }
}

export default Object.freeze(new ProductService());
