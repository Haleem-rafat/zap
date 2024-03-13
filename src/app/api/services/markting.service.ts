import { EAPI } from '@constants/endpoints';
import {
  IMarketingRequest,
  IMarktingService,
  MarketingServiceCategory,
  MarketingServiceSubCategory,
} from '@servicesTypes/markting.types';
import axios from 'axios';
import * as Yup from 'yup';
import api from '..';
import { ICustomResponse } from '../api-types';

class marktingService {
  // category
  public async marktingCategoryList(): Promise<ICustomResponse<MarketingServiceCategory[]>> {
    const { data } = await api.get(EAPI.MARKTING_CATEGORY);
    return data;
  }
  public async addMarktingCategory(body) {
    const { data } = await api.post(EAPI.MARKTING_CATEGORY, body);
    return data;
  }
  public async editMarktingCategory(categoryId, body) {
    const { data } = await api.patch(`${EAPI.MARKTING_CATEGORY}/${categoryId}`, body);
    return data;
  }
  public async uploadCategoryMarkting(file: File) {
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
  public async marktingSubCategoryList(
    params
  ): Promise<ICustomResponse<MarketingServiceSubCategory[]>> {
    const { data } = await api.get(EAPI.MARKTING_SUB_CATEGORY, { params });
    return data;
  }
  public async addMarktingSubCategory(body) {
    const { data } = await api.post(EAPI.MARKTING_SUB_CATEGORY, body);
    return data;
  }
  public async editMarktingSubCategory(subCategoryId, body) {
    const { data } = await api.patch(`${EAPI.MARKTING_SUB_CATEGORY}/${subCategoryId}`, body);
    return data;
  }
  public async uploadCategorySubMarkting(file: File) {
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
  public async MarktingServiceList(params): Promise<ICustomResponse<IMarktingService[]>> {
    const { data } = await api.get(EAPI.MARKTING_SERVICE, { params });
    return data;
  }
  public async MarktingServiceById(serviceId): Promise<ICustomResponse<IMarktingService>> {
    const { data } = await api.get(`${EAPI.MARKTING_SERVICE}/${serviceId}`);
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

  public async uploadMarktingService(file: File) {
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

  // Request
  public async MarktingRequestList(params): Promise<ICustomResponse<IMarketingRequest[]>> {
    const { data } = await api.get(EAPI.MARKTING_REQUESTS, { params });
    return data;
  }
  public async MarktingRequestById(
    marketingServiceRequestId: string
  ): Promise<ICustomResponse<IMarketingRequest>> {
    const { data } = await api.get(
      `${EAPI.MARKTING_REQUESTS_DETAILS}/${marketingServiceRequestId}}`
    );
    return data;
  }
  public async MarktingRequesAccept(marketingServiceRequestId: string) {
    const { data } = await api.patch(
      `${EAPI.MARKTING_REQUESTS_ACCEPT}/${marketingServiceRequestId}`
    );
    return data;
  }
  public async MarktingRequestReject(marketingServiceRequestId: string) {
    const { data } = await api.patch(
      `${EAPI.MARKTING_REQUESTS_REJECT}/${marketingServiceRequestId}`
    );
    return data;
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

  public addMarktingServiceSchema = Yup.object().shape({
    title: Yup.string().required('Title can not be empty'),
    description: Yup.string().required('Description can not be empty'),
    price: Yup.number().required('Price can not be empty'),
    currency: Yup.object().required('Currency can not be empty'),
    marketingServiceCategoryId: Yup.object()
      .shape({
        label: Yup.mixed(),
        value: Yup.string(),
      })
      .nullable()
      .required('Marketing service category can not be empty'),
    marketingServiceSubCategoryId: Yup.object()
      .shape({
        label: Yup.mixed(),
        value: Yup.string(),
      })
      .nullable()
      .required('Marketing service sub category can not be empty'),
    itemsOffered: Yup.array()
      .min(1, 'Items offered can not be empty')
      .required('Items offered can not be empty'),
    images: Yup.array().min(1, 'Images can not be empty').required('Images can not be empty'),
  });
}

export default Object.freeze(new marktingService());
