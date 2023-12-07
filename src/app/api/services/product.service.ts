import { EAPI } from '@constants/endpoints';
import { IRoleList } from '@servicesTypes/role.types';
import * as Yup from 'yup';
import axios from 'axios';
import api from '..';
import { ICustomResponse } from '../api-types';

class ProductService {
  public async editCategory(categoryId, body) {
    const { data } = await api.patch(`${EAPI.CATEGORY}/${categoryId}`, body);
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

  public async productList(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.PRODUCT, { params });
    return data;
  }
}

export default Object.freeze(new ProductService());
