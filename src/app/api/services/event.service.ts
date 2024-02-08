import { EAPI } from '@constants/endpoints';
import axios from 'axios';
import api from '..';
import { ICustomResponse } from '../api-types';

class eventService {
  public async eventList(params): Promise<ICustomResponse<any[]>> {
    const { data } = await api.get(EAPI.EVENT, { params });
    return data;
  }

  public async uploadImage(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;

    const fileExt = file.name.split('.').pop();

    // getting the required link from our server (with our auth)
    const { data } = await api.get(EAPI.EVENT_PRE_SIGNED_URL, {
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
      key: 'eventType',
      label: 'Event type',
      type: 'select',
      placeholder: 'Select event type',
      options: [
        { label: 'Abu Dhabi', value: 'Abu Dhabi' },
        { label: 'Dubai', value: 'Dubai' },
        { label: 'Sharjah', value: 'Sharjah' },
        { label: 'Ajman', value: 'Ajman' },
        { label: 'Umm Al Quwain', value: 'Umm Al Quwain' },
        { label: 'Ras Al Khaimah', value: 'Ras Al Khaimah' },
        { label: 'Fujairah', value: 'Fujairah' },
      ],
    },
    {
      key: 'buildingNumber',
      label: 'Building number',
      type: 'text',
      placeholder: 'Enter building number',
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
      key: 'media',
      label: 'Media',
      type: 'media',
    },
  ];
}

export default Object.freeze(new eventService());
