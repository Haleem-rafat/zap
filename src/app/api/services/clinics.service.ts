import { EAPI } from '@constants/endpoints';
import { IclinicsList } from '@servicesTypes/clinics.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class ClinicsService {
  public async clinicsList(params): Promise<ICustomResponse<IclinicsList[]>> {
    const { data } = await api.get(EAPI.CLINICS, { params });
    return data;
  }
  public async clinicsById(clinicsId): Promise<ICustomResponse<IclinicsList>> {
    const { data } = await api.get(`${EAPI.CLINICS}/${clinicsId}`);
    return data;
  }
  public async clinicsUpdateApproval(clinicId, body) {
    const { data } = await api.patch(`${EAPI.CLINICS}/${clinicId}/update-approval`, body);
    return data;
  }
  public async getclinicGrowth() {
    const { data } = await api.get(EAPI.CLINICS_ANALYTICS_GROWTH);
    return data;
  }
}

export default Object.freeze(new ClinicsService());
