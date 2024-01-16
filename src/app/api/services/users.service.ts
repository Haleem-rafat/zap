import { EAPI } from '@constants/endpoints';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class UsersService {
  public async usersList(params): Promise<ICustomResponse<IUeserClinicOwner[] | IUeserDoctor[]>> {
    const { data } = await api.get(EAPI.USERS, { params });
    return data;
  }

  public async usersById(userId): Promise<ICustomResponse<IUeserClinicOwner | IUeserDoctor>> {
    const { data } = await api.get(`${EAPI.USERS}/${userId}`);
    return data;
  }

  public async updqateApprovalUsersDoctor(doctorId, body) {
    const { data } = await api.put(`${EAPI.USERS_DOCTOR}/${doctorId}/update-approval`, body);
    return data;
  }

  public async getDoctorGrowth() {
    const { data } = await api.get(EAPI.DOCTOR_ANALYTICS_GROWTH);
    return data;
  }
}

export default Object.freeze(new UsersService());
