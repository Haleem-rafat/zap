import { EAPI } from '@constants/endpoints';
import api from '..';
import { ICustomResponse } from '../api-types';

class RolesService {
  public async rolesList(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.ROLES, { params });
    return data;
  }
}

export default Object.freeze(new RolesService());
