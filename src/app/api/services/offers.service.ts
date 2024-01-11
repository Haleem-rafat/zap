import { EAPI } from '@constants/endpoints';
import { IOfferList } from '@servicesTypes/offer.types';
import { IProductListBundle, IProductListItems } from '@servicesTypes/product.type';
import * as Yup from 'yup';
import api from '..';
import { ICustomResponse } from '../api-types';

class OffersService {
  public async addNewOffer(body) {
    const { data } = await api.post(EAPI.OFFERS, body);
    return data;
  }

  public async offerList(params): Promise<ICustomResponse<IOfferList[]>> {
    const { data } = await api.get(EAPI.OFFERS, { params });
    return data;
  }

  public async offerById(offerId): Promise<ICustomResponse<IOfferList>> {
    const { data } = await api.get(`${EAPI.OFFERS}/${offerId}/details`);
    return data;
  }
  public async offerProductsById(
    offerId,
    params
  ): Promise<ICustomResponse<IProductListItems | IProductListBundle>> {
    const { data } = await api.get(`${EAPI.OFFERS}/${offerId}/products`, { params });
    return data;
  }
  public async addProductsInOfferDetails(offerId, body) {
    const { data } = await api.post(`${EAPI.OFFERS}/${offerId}/products`, body);
    return data;
  }
  public async deleteProductsInOfferDetails(offerId, body) {
    const { data } = await api.delete(`${EAPI.OFFERS}/${offerId}/products`, { data: body });
    return data;
  }

  //  Schemas
  public addOfferschemas = Yup.object().shape({
    name: Yup.string().trim().required('Name can not be empty'),
    discountType: Yup.object().required('Discount type can not be empty'),
    discount: Yup.number()
      .required('Discount can not be empty')
      .when('discountType', (discountType, schema) => {
        if (discountType[0].value === 'percentage') {
          return schema
            .min(1, 'Discount cannot exceed 1')
            .max(100, ' Discount cannot exceed 100%')
            .required(' Discount is required');
        } else {
          return schema.min(1, ' Discount cannot exceed 1').required(' Discount is required');
        }
      }),
    startDate: Yup.string().required('Start date can not be empty'),
    expiryDate: Yup.string().required('Expiry date can not be empty'),
  });

  // form filds
  public offerFormFields = [
    {
      key: 'name',
      label: 'Offer name',
      type: 'text',
      placeholder: 'Enter offer name',
    },
    {
      key: 'discountType',
      label: 'Discount type',
      type: 'select',
      placeholder: 'Selct discount type',
      options: [
        { label: 'Percentage', value: 'percentage' },
        { label: 'Fixed amount', value: 'fixedAmount' },
      ],
    },
    {
      key: 'discount',
      label: 'Discount',
      type: 'number',
      min: 1,
      placeholder: 'Enter discount',
    },
    {
      key: 'startDate',
      label: 'Start date',
      type: 'date',
      placeholder: 'Enter start date',
    },
    {
      key: 'expiryDate',
      label: 'Expiry date',
      type: 'date',
      placeholder: 'Enter expiry date',
    },
  ];
}

export default Object.freeze(new OffersService());
