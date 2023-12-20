import { EAPI } from '@constants/endpoints';
import { IRoleList } from '@servicesTypes/role.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class ClinicsService {
  public async clinicsList(params): Promise<ICustomResponse<IRoleList>> {
    const { data } = await api.get(EAPI.CLINICS, { params });
    return data;
  }
}

export default Object.freeze(new ClinicsService());
