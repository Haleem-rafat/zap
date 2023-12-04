import { EAPI } from '@constants/endpoints';
import api from '..';
import { ICustomResponse } from '../api-types';

class AdminService {
  public async adminList(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.ADMIN, { params });
    return data;
  }
}

export default Object.freeze(new AdminService());
