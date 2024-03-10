import { EAPI } from '@constants/endpoints';
import * as Yup from 'yup';
import axios from 'axios';
import api from '..';
import { ICustomResponse } from '../api-types';

class marktingService {
  // category
  public async marktingCategoryList(): Promise<ICustomResponse<any[]>> {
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
  public async uploadCategoryMarkting(file: File): Promise<any> {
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

  // sub category
  public async marktingSubCategoryList(params): Promise<ICustomResponse<any[]>> {
    const { data } = await api.get(EAPI.MARKTING_SUB_CATEGORY, { params });
    return data;
  }
  public async addMarktingSubCategory(body) {
    const { data } = await api.post(EAPI.MARKTING_SUB_CATEGORY, body);
    return data;
  }
  public async editMarktingSubCategory(subCategoryId, body): Promise<ICustomResponse<any[]>> {
    const { data } = await api.patch(`${EAPI.MARKTING_SUB_CATEGORY}/${subCategoryId}`, body);
    return data;
  }
  public async uploadCategorySubMarkting(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    const fileExt = file.name.split('.').pop();
    const { data } = await api.get(EAPI.MARKTING_SUB_CATEGORY_PRE_SIGNED_URL, {
      params: { filename: 'image.' + fileExt },
    });
    const preSignedURL = data?.payload?.data?.preSignedUrl;
    const cloudURL = data?.payload?.data?.cloudFrontUrl;
    const putPreSignedUrl = await axios.put(preSignedURL, file, {
      headers: { 'Content-Type': fileType },
    });
    return cloudURL;
  }

  // service
  public async MarktingServiceList(params): Promise<ICustomResponse<any[]>> {
    const { data } = await api.get(EAPI.MARKTING_SERVICE, { params });
    return data;
  }
  public async addMarktingService(body) {
    const { data } = await api.post(EAPI.MARKTING_SERVICE, body);
    return data;
  }
  public async editMarktingService(serviceId, body) {
    const { data } = await api.patch(`${EAPI.MARKTING_SERVICE}/${serviceId}`, body);
    return data;
  }

  public async uploadMarktingService(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    const fileExt = file.name.split('.').pop();
    const { data } = await api.get(EAPI.MARKTING_SERVICE_PRE_SIGNED_URL, {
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

  public addMarktingSubCategorySchema = Yup.object().shape({
    pictureUrl: Yup.string().required('Picture can not be empty'),
    name: Yup.string().required('Markting sub category name can not be empty'),
    marketingServiceCategoryId: Yup.object()
      .nullable()
      .required('Marketing service category can not be empty'),
  });
}

export default Object.freeze(new marktingService());
