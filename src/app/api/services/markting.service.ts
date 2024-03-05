import { EAPI } from '@constants/endpoints';
import * as Yup from 'yup';
import axios from 'axios';
import api from '..';
import { ICustomResponse } from '../api-types';

class marktingService {
  public async marktingCategory(): Promise<ICustomResponse<any[]>> {
    const { data } = await api.get(EAPI.MARKTING_CATEGORY);
    return data;
  }
  public async addMarktingCategory(body) {
    const { data } = await api.post(EAPI.MARKTING_CATEGORY, body);
    return data;
  }
  public async editMarktingCategory(categoryId, body): Promise<ICustomResponse<any[]>> {
    const { data } = await api.patch(`${EAPI.MARKTING_CATEGORY}/${categoryId}`, body);
    return data;
  }

  public async uploadMarkting(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    const fileExt = file.name.split('.').pop();
    const { data } = await api.get(EAPI.MARKTING_CATEGORY_PRE_SIGNED_URL, {
      params: { filename: 'image.' + fileExt },
    });
    const preSignedURL = data?.payload?.data?.preSignedUrl;
    const cloudURL = data?.payload?.data?.cloudFrontUrl;
    const putPreSignedUrl = await axios.put(preSignedURL, file, {
      headers: { 'Content-Type': fileType },
    });
    return cloudURL;
  }

  /* API SCHEMAS */
  public addMarktingCategorySchema = Yup.object().shape({
    pictureUrl: Yup.string().required('Picture can not be empty'),
    name: Yup.string().trim().required('Markting category name can not be empty'),
  });
}

export default Object.freeze(new marktingService());
