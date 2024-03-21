import { EAPI } from '@constants/endpoints';
import { IPlans } from '@servicesTypes/plans.types';
import { ICustomResponse } from '../api-types';
import api from '..';

class PlansService {
  public async plansList(params): Promise<ICustomResponse<IPlans[]>> {
    const { data } = await api.get(EAPI.PLANS, { params });
    return data;
  }
}

export default Object.freeze(new PlansService());
