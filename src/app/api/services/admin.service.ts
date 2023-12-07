import { EAPI } from '@constants/endpoints';
import { IadminList } from '@servicesTypes/admin.types';
import * as Yup from 'yup';
import api from '..';
import { ICustomResponse } from '../api-types';

class AdminService {
  public async adminList(params): Promise<ICustomResponse<IadminList>> {
    const { data } = await api.get(EAPI.ADMIN, { params });
    return data;
  }

  public async addNewAdmin(body) {
    const { data } = await api.post(EAPI.ADMIN, body);
    return data;
  }
  public async getAdminById(id) {
    const { data } = await api.get(`${EAPI.ADMIN}/${id}`);
    return data;
  }
  public async deleteAdmin(id) {
    const { data } = await api.delete(`${EAPI.DELETE_ADMIN}/${id}`);
    return data;
  }
  public async toggleAdminStatus(status, id) {
    console.log('====================================');
    console.log(status, id);
    console.log('====================================');
    const { data } = await api.patch(
      `${status === 'ACTIVE' ? `${EAPI.UNSUSPEND_ADMIN}` : EAPI.SUSPEND_ADMIN}/${id} `
    );
    return data;
  }

  // addAdminSchema
  public addAdminSchema = Yup.object().shape({
    roleId: Yup.string().required('Role  can not be empty'),
    firstName: Yup.string().required('First name  can not be empty'),
    lastName: Yup.string().required('Last name can not be empty'),
    email: Yup.string().email('Please enter a valid email').required('Email cannot be empty'),
    password: Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
        'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character'
      )
      .required('Password is required'),
    permissions: Yup.object(),
  });
}

export default Object.freeze(new AdminService());
