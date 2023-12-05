import { EAPI } from '@constants/endpoints';
import { IadminList } from '@servicesTypes/admin.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class AdminService {
  public async adminList(params): Promise<ICustomResponse<IadminList>> {
    const { data } = await api.get(EAPI.ADMIN, { params });
    return data;
  }
}

export default Object.freeze(new AdminService());
