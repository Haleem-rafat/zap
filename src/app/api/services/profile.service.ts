import { EAPI } from '@constants/endpoints';
import * as Yup from 'yup';
import axios from 'axios';
import api from '..';

class ProfileServices {
    public async getAdminInfo(id) {
        const { data } = await api.get(`${EAPI.ADMIN}/${id}`);
        return data;
    }
    public async updateAdminInfo(body) {
        const { data } = await api.patch(`${EAPI.UPDATE_ADMIN}`, body);
        return data;
    }

    public async uploadImage(file: File): Promise<any> {
        const { name: filename, type: fileType } = file;

        const fileExt = file.name.split('.').pop();

        // getting the required link from our server (with our auth)
        const { data } = await api.get(EAPI.CATEGORY_PRE_SIGNED_URL, {
            params: { filename: 'image.' + fileExt },
        });

        const preSignedURL = data?.payload?.data?.preSignedUrl;
        const cloudURL = data?.payload?.data?.cloudFrontUrl;

        // put the image to aws service (without our auth)
        const putPreSignedUrl = await axios.put(preSignedURL, file, {
            headers: { 'Content-Type': fileType },
        });

        return cloudURL;
    }

    public editAdminProfileSchema = Yup.object().shape({
        firstName: Yup.string().required('First name  can not be empty'),
        lastName: Yup.string().required('Last name can not be empty'),
        profilePictureUrl: Yup.string(),
        email: Yup.string(),
    });
}

export default Object.freeze(new ProfileServices());
