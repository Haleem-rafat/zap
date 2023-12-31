import { EAPI } from '@constants/endpoints';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class UsersService {
  public async UsersList(params): Promise<ICustomResponse<IUeserClinicOwner | IUeserDoctor>> {
    const { data } = await api.get(EAPI.USERS, { params });
    return data;
  }

  public async updqateApprovalUsersDoctor(doctorId, body) {
    const { data } = await api.put(`${EAPI.USERS}/${doctorId}/update-approval`, body);
    return data;
  }
}

export default Object.freeze(new UsersService());
