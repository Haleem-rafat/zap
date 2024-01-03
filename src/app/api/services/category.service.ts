import { EAPI } from '@constants/endpoints';
import { ICategoryList } from '@servicesTypes/category.types';
import * as Yup from 'yup';
import axios from 'axios';
import api from '..';
import { ICustomResponse } from '../api-types';

class CategoryService {
  public async categoryList(params): Promise<ICustomResponse<ICategoryList[]>> {
    const { data } = await api.get(EAPI.CATEGORY, { params });
    return data;
  }
  public async archiveCategory(categoryId) {
    const { data } = await api.patch(`${EAPI.ARCHIVE_CATEGORY}/${categoryId}`);
    return data;
  }
  public async unArchiveCategory(categoryId) {
    const { data } = await api.patch(`${EAPI.UN_ARCHIVE_CATEGORY}/${categoryId}`);
    return data;
  }

  public async addNewCategory(body) {
    const { data } = await api.post(EAPI.CATEGORY, body);
    return data;
  }
  public async getCategoryById(categoryId) {
    const { data } = await api.get(`${EAPI.CATEGORY}/${categoryId}`);
    return data;
  }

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

  /* API SCHEMAS */
  public addNewCategorySchema = Yup.object().shape({
    nameEn: Yup.string().trim().required('English name can not be empty'),
    nameAr: Yup.string()
      .trim()
      .required('Arabic name can not be empty')
      .matches(/[\u0600-\u06FF]/, 'You must write arabic letters'),
    pictureUrl: Yup.string().required('Picture  can not be empty'),
  });
}

export default Object.freeze(new CategoryService());
