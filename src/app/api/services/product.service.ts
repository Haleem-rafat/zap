import { EAPI } from '@constants/endpoints';
import * as Yup from 'yup';
import axios from 'axios';

import {
  IApplicationSite,
  ICategoryRevenue,
  IDegreeOfPenetration,
  IIngredient,
  IManufacturer,
  IProductListBundle,
  IProductListItems,
  IProductPaymentMethods,
  IProtocol,
  IRecommendedType,
  Ibrand,
} from '@servicesTypes/product.type';
import api from '..';
import { ICustomResponse } from '../api-types';

class ProductService {
  public async uploadImage(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;

    const fileExt = file.name.split('.').pop();

    // getting the required link from our server (with our auth)
    const { data } = await api.get(EAPI.PRODUCT_PRE_SIGNED_URL, {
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

  public async productList(params): Promise<ICustomResponse<IProductListItems[]>> {
    const { data } = await api.get(EAPI.PRODUCT, { params });
    return data;
  }

  public async productById(
    productId
  ): Promise<ICustomResponse<IProductListItems | IProductListBundle>> {
    const { data } = await api.get(`${EAPI.PRODUCT_DETAILS}/${productId}`);
    return data;
  }

  public async addNewItemsproduct(body) {
    const { data } = await api.post(EAPI.PRODUCT_ITEMS, body);
    return data;
  }
  public async editItemsProduct(productId, body) {
    const { data } = await api.patch(`${EAPI.PRODUCT_ITEMS}/${productId}/details`, body);
    return data;
  }

  public async addNewBundleproduct(body) {
    const { data } = await api.post(EAPI.PRODUCT_BUNDLE, body);
    return data;
  }
  public async editBundelProduct(productId, body) {
    const { data } = await api.patch(`${EAPI.PRODUCT_BUNDLE}/${productId}/details`, body);
    return data;
  }

  public async archiveProduct(productId) {
    const { data } = await api.patch(`${EAPI.PRODUCT_ARCHIVE}/${productId}`);
    return data;
  }
  public async unArchiveProduct(productId) {
    const { data } = await api.patch(`${EAPI.PRODUCT_UN_ARCHIVE}/${productId}`);
    return data;
  }

  // other options
  public async brandList(): Promise<ICustomResponse<Ibrand[]>> {
    const { data } = await api.get(EAPI.BRAND);
    return data;
  }
  public async applicationSiteList(): Promise<ICustomResponse<IApplicationSite[]>> {
    const { data } = await api.get(EAPI.APPLICATION_SITE);
    return data;
  }
  public async ingredientList(): Promise<ICustomResponse<IIngredient[]>> {
    const { data } = await api.get(EAPI.INGREDIENT);
    return data;
  }
  public async degreeOfPentrationList(): Promise<ICustomResponse<IDegreeOfPenetration[]>> {
    const { data } = await api.get(EAPI.DEGREE_OF_PENTRATION);
    return data;
  }
  public async protocolsList(): Promise<ICustomResponse<IProtocol[]>> {
    const { data } = await api.get(EAPI.PROTOCOLS);
    return data;
  }
  public async manufacturersList(): Promise<ICustomResponse<IManufacturer[]>> {
    const { data } = await api.get(EAPI.MANUFACTURERS);
    return data;
  }
  public async recommendationTypesList(): Promise<ICustomResponse<IRecommendedType[]>> {
    const { data } = await api.get(EAPI.RECOMMENDATIONTYPES);
    return data;
  }

  public async addProductSelections(selectionName, values) {
    const { data } = await api.post(selectionName, values);
    return data;
  }

  // use in setting
  public async getProductPaymentMethod(): Promise<ICustomResponse<IProductPaymentMethods>> {
    const { data } = await api.get(EAPI.PRODUCT_PAYMENT_METHOD);
    return data;
  }

  public async getProductShipping(): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.PRODUCT_SHIPPING);
    return data;
  }

  public async updateProductShipping(body) {
    const { data } = await api.patch(EAPI.PRODUCT_SHIPPING, body);
    return data;
  }

  // use in dropdawen
  public async getAllCurrencies() {
    const { data } = await api.get(EAPI.PRODUCT_CURRENIES);
    return data;
  }

  // use in dashboard analytics
  //product-growth-analytics
  public async getProductGrowth() {
    const { data } = await api.get(EAPI.PRODUCT_ANALYTICS_GROWTH);
    return data;
  }
  // use in dashboard analytics
  public async getProductStock(params) {
    const { data } = await api.get(EAPI.PRODUCT_STOCK, { params });
    return data;
  }
  // use in dashboard analytics
  public async getCategoryRevenue(params): Promise<ICustomResponse<ICategoryRevenue[]>> {
    const { data } = await api.get(EAPI.CATEGORY_REVENUE, { params });
    return data;
  }

  /* API SCHEMAS */
  public addInfoProductSchemas = Yup.object().shape({
    titleEn: Yup.string().trim().required('English title can not be empty'),
    titleAr: Yup.string().trim().required('Arabic title can not be empty'),
    descriptionEn: Yup.string().trim().required('English description can not be empty'),
    descriptionAr: Yup.string().trim().required('Arabic description can not be empty'),
    price: Yup.number().required('Price can not be empty'),
    currency: Yup.object().required('Currency can not be empty'),
    images: Yup.array().min(1, 'Images can not be empty').required('Images can not be empty'),
    video: Yup.string().notRequired(),
    hyperLink: Yup.string().trim().notRequired(),
  });

  public addMeasureProductSchemas = Yup.object().shape({
    quantityInStock: Yup.number().required('Quantity in stock can not be empty'),
    weight: Yup.number().required('weight can not be empty'),
    weightUnit: Yup.string().trim().required('Weight unit can not be empty'),
    brand: Yup.object().required('Brand can not be empty'),
    applicationSite: Yup.object().required('Application Site can not be empty'),
    degreeOfPenetration: Yup.object().required('Category Site can not be empty'),
    ingredients: Yup.array().required('Ingredients Site can not be empty'),
    protocol: Yup.object().required('Protocol Site can not be empty'),
    manufacturer: Yup.object().required('Manufacturer Site can not be empty'),
    recommendedTypes: Yup.array().required('Recommended types Site can not be empty'),
  });

  public AddProductBundelSchemas = Yup.object().shape({
    titleEn: Yup.string().trim().required('English title can not be empty'),
    titleAr: Yup.string().trim().required('Arabic title can not be empty'),
    descriptionEn: Yup.string().trim().required('English description can not be empty'),
    descriptionAr: Yup.string().trim().required('Arabic description can not be empty'),
    quantityInStock: Yup.number().required('Quantity in stock can not be empty'),
    price: Yup.number().required('Price can not be empty'),
    currency: Yup.object().required('Currency can not be empty'),
    images: Yup.array().min(1, 'Images can not be empty').required('Images can not be empty'),
    video: Yup.string().notRequired(),
  });

  //form_fields_product_info
  public productInfoformFields = [
    { key: 'titleEn', label: 'English title', type: 'text', placeholder: 'Enter English title' },
    { key: 'titleAr', label: 'Arabic title', type: 'text', placeholder: 'Enter Arabic title' },
    {
      key: 'descriptionEn',
      label: 'English description',
      type: 'textarea',
      placeholder: 'Enter English description',
    },
    {
      key: 'descriptionAr',
      label: 'Arabic description',
      type: 'textarea',
      placeholder: 'Enter Arabic description',
    },
    { key: 'price', label: 'Price', type: 'number', placeholder: 'Enter Price', min: 1 },
    { key: 'currency', label: 'Currency', type: 'select', placeholder: 'Enter currency' },
  ];

  public measureFormFields = [
    {
      key: 'quantityInStock',
      label: 'Quantity in stock',
      type: 'number',
      placeholder: 'Enter quantity in stock',
      min: 1,
    },
    { key: 'weight', label: 'Size', type: 'number', placeholder: 'Enter weight', min: 1 },
    { key: 'weightUnit', label: 'Size unit', type: 'text', placeholder: 'Enter Weight unit' },
  ];

  public AddProductBundelFields = [
    { key: 'titleEn', label: 'English title', type: 'text', placeholder: 'Enter English title' },
    { key: 'titleAr', label: 'Arabic title', type: 'text', placeholder: 'Enter Arabic title' },
    {
      key: 'descriptionEn',
      label: 'English description',
      type: 'textarea',
      placeholder: 'Enter English description',
    },
    {
      key: 'descriptionAr',
      label: 'Arabic description',
      type: 'textarea',
      placeholder: 'Enter Arabic description',
    },
    {
      key: 'quantityInStock',
      label: 'Stock',
      type: 'number',
      placeholder: 'Enter quantity in stock',
      min: 1,
    },
    { key: 'price', label: 'Price', type: 'number', placeholder: 'Enter Price', min: 1 },
    { key: 'currency', label: 'Currency', type: 'select', placeholder: 'Enter currency' },
  ];
}

export default Object.freeze(new ProductService());
