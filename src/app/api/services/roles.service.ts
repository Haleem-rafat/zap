import { EAPI } from '@constants/endpoints';
import { IRoleList } from '@servicesTypes/role.types';
import * as Yup from 'yup';
import api from '..';
import { ICustomResponse } from '../api-types';

class RolesService {
  public async rolesList(params): Promise<ICustomResponse<IRoleList>> {
    const { data } = await api.get(EAPI.ROLES, { params });
    return data;
  }

  public async roleById(roleId: string): Promise<ICustomResponse<IRoleList>> {
    const { data } = await api.get(`${EAPI.ROLES}/${roleId}`);
    return data;
  }

  public async addNewRoles(name: string) {
    const { data } = await api.post(EAPI.ROLES, name);
    return data;
  }

  public async editRoles(roleId: string, name: string) {
    const { data } = await api.patch(`${EAPI.ROLES}/${roleId}`, name);
    return data;
  }
  public async deleteRoles(roleId: string) {
    const { data } = await api.delete(`${EAPI.DELETE_ROLE}/${roleId}`);
    return data;
  }

  /* API SCHEMAS */
  public addNewRolesSchema = Yup.object().shape({
    name: Yup.string().required('Name of role can not be empty'),
  });
}

export default Object.freeze(new RolesService());
