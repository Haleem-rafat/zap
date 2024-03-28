import { EAPI } from '@constants/endpoints';
import axios from 'axios';
import * as Yup from 'yup';
import { IEvantList } from '@servicesTypes/event.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class eventService {
  public async eventList(params): Promise<ICustomResponse<IEvantList[]>> {
    const { data } = await api.get(EAPI.EVENT, { params });
    return data;
  }
  public async eventDetails(eventId): Promise<ICustomResponse<IEvantList>> {
    const { data } = await api.get(`${EAPI.EVENT}/${eventId}`);
    return data;
  }
  public async addEnevt(body) {
    const { data } = await api.post(EAPI.EVENT, body);
    return data;
  }
  public async editEvent(eventId, body) {
    const { data } = await api.patch(`${EAPI.EVENT}/${eventId}`, body);
    return data;
  }
  public async eventCategory(): Promise<ICustomResponse<any[]>> {
    const { data } = await api.get(EAPI.EVENT_CATEGORY);
    return data;
  }
  public async addEventCategory(body) {
    const { data } = await api.post(EAPI.EVENT_CATEGORY, body);
    return data;
  }
  public async editEventCategory(categoryId, body): Promise<ICustomResponse<any[]>> {
    const { data } = await api.patch(`${EAPI.EVENT_CATEGORY}/${categoryId}`, body);
    return data;
  }

  public async uploadEventMedia(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    const fileExt = file.name.split('.').pop();
    const { data } = await api.get(EAPI.EVENT_MEDIA_PRE_SIGNED_URL, {
      params: { filename: 'image.' + fileExt },
    });
    const preSignedURL = data?.payload?.data?.preSignedUrl;
    const cloudURL = data?.payload?.data?.cloudFrontUrl;
    const putPreSignedUrl = await axios.put(preSignedURL, file, {
      headers: { 'Content-Type': fileType },
    });
    return cloudURL;
  }

  public async uploadCategoryEvent(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    const fileExt = file.name.split('.').pop();
    const { data } = await api.get(EAPI.EVENT_CATEGORY_PRE_SIGNED_URL, {
      params: { filename: 'image.' + fileExt },
    });
    const preSignedURL = data?.payload?.data?.preSignedUrl;
    const cloudURL = data?.payload?.data?.cloudFrontUrl;
    const putPreSignedUrl = await axios.put(preSignedURL, file, {
      headers: { 'Content-Type': fileType },
    });
    return cloudURL;
  }

  //Schema
  public eventInfoFormFieldSchemas = Yup.object().shape({
    presenterName: Yup.string().trim().notRequired(),
    title: Yup.string().trim().required('Title can not be empty'),
    description: Yup.string().trim().required('description can not be empty'),
    capacity: Yup.number().required('Capacity can not be empty'),
    startTime: Yup.string().trim().required('Start time can not be empty'),
    startDate: Yup.string().trim().required('Start date can not be empty'),
    endDate: Yup.string().trim().required('End date can not be empty'),
    regionType: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .required('Region type can not be empty'),
    media: Yup.array()
      .of(
        Yup.object().shape({
          type: Yup.string(),
          url: Yup.string(),
        })
      )
      .min(1, 'Media can not be empty')
      .required('Media can not be empty'),
  });
  public eventDetailsFormFieldsSchemas = Yup.object().shape({
    eventCategories: Yup.array().required('Categories can not be empty'),
    eventPricingType: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .required('Presenter name can not be empty'),
    price: Yup.number().when('eventPricingType', (eventPricingType, schema) => {
      if (eventPricingType?.[0]?.value === 'paid') {
        return schema.required('price can not be empt');
      } else {
        return schema.notRequired();
      }
    }),
    currency: Yup.object().when('eventPricingType', (eventPricingType, schema) => {
      if (eventPricingType?.[0]?.value === 'paid') {
        return schema.required('currency can not be empty');
      } else {
        return schema.notRequired();
      }
    }),

    eventType: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .required('Event type can not be empty'),
    street: Yup.string().when('eventType', (eventType, schema) => {
      if (eventType?.[0]?.value === 'offline') {
        return schema.required('Street can not be empty');
      } else {
        return schema.notRequired();
      }
    }),
    country: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .when('eventType', (eventType, schema) => {
        if (eventType?.[0]?.value === 'offline') {
          return schema.required('Country can not be empty');
        } else {
          return schema.notRequired();
        }
      }),
    city: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .when('eventType', (eventType, schema) => {
        if (eventType?.[0]?.value === 'offline') {
          return schema.required('City can not be empty');
        } else {
          return schema.notRequired();
        }
      }),
    onlineMeetLink: Yup.string().when('eventType', (eventType, schema) => {
      if (eventType?.[0]?.value === 'virtual') {
        return schema
          .required('On line meetLink can not be empty')
          .matches(/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/, 'You must write URL');
      } else {
        return schema.notRequired();
      }
    }),
  });
  /* API SCHEMAS */
  public addEventCategorySchema = Yup.object().shape({
    name: Yup.string().trim().required('Event category name can not be empty'),
    pictureUrl: Yup.string().required('Picture can not be empty'),
    isForSubscribedUsers: Yup.boolean().required('Subscribed User is required'),
  });
  // form filds
  public eventDetailsFormFields = [
    {
      key: 'eventPricingType',
      label: 'Event pricing type',
      type: 'select',
      placeholder: 'Selct event pricing type',
      options: [
        { label: 'Free', value: 'free' },
        { label: 'Paid', value: 'paid' },
      ],
    },
    {
      key: 'price',
      label: 'Price',
      type: 'number',
      placeholder: 'Enter price',
    },
    {
      key: 'currency',
      label: 'Currency',
      type: 'select',
      placeholder: 'Select currency',
    },
    {
      key: 'eventType',
      label: 'Event type',
      type: 'select',
      placeholder: 'Select event type',
      options: [
        { label: 'Virtual', value: 'virtual' },
        { label: 'Offline', value: 'offline' },
      ],
    },
    {
      key: 'street',
      label: 'Street name',
      type: 'text',
      placeholder: 'Enter street name',
    },
    {
      key: 'country',
      label: 'Country',
      type: 'select',
      placeholder: 'Select country',
    },
    {
      key: 'city',
      label: 'City',
      type: 'select',
      placeholder: 'Select city',
    },
    {
      key: 'onlineMeetLink',
      label: 'Online meet Link',
      type: 'text',
      placeholder: 'Enter online meet Link',
    },
  ];
  public eventInfoFormFields = [
    {
      key: 'presenterName',
      label: 'Presenter name',
      type: 'text',
      placeholder: 'Enter presenter name',
    },
    {
      key: 'title',
      label: 'Title',
      type: 'text',
      placeholder: 'Enter title',
    },
    {
      key: 'description',
      label: 'Description',
      type: 'textArea',
      placeholder: 'Enter description',
    },
    {
      key: 'capacity',
      label: 'Capacity',
      type: 'number',
      min: 1,
      placeholder: 'Enter capacity',
    },
    {
      key: 'startTime',
      label: 'Start time',
      type: 'time',
      placeholder: 'Enter start time',
    },
    {
      key: 'startDate',
      label: 'Start date',
      type: 'date',
      placeholder: 'Enter start date',
    },
    {
      key: 'endDate',
      label: 'End date',
      type: 'date',
      placeholder: 'Enter end date',
    },
    {
      key: 'regionType',
      label: 'Region type',
      type: 'select',
      placeholder: 'Select region type',
      options: [
        { label: 'International', value: 'International' },
        { label: 'Regional', value: 'Regional' },
        { label: 'UAE', value: 'UAE' },
        { label: 'National', value: 'National' },
        { label: 'Global', value: 'Global' },
      ],
    },
    {
      key: 'media',
      label: 'Media',
      type: 'media',
    },
  ];
}

export default Object.freeze(new eventService());
