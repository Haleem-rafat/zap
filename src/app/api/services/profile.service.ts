import { EAPI } from '@constants/endpoints';
import * as Yup from 'yup';
import api from '..';

class ProfileServices {
    public async getAdminInfo(id) {
        const { data } = await api.get(`${EAPI.ADMIN}/${id}`);
        return data;
    }





    public editAdminProfileSchema = Yup.object().shape({
        firstName: Yup.string().required('First name  can not be empty'),
        lastName: Yup.string().required('Last name can not be empty'),
        profilePicture: Yup.string(),
        email: Yup.string(),
    });

}

export default Object.freeze(new ProfileServices());
