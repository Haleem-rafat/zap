import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AxiosError } from 'axios';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import eventService from '@services/event.service';
import productService from '@services/product.service';
import { IEventCategoryForm } from '@servicesTypes/event.types';
import useSWR, { KeyedMutator } from 'swr';

import { Button, MainModal, MinaSelect, TostMessage } from '@UI/index';
import { formateUtsDateToTimeStamp } from '@app/utils/formate-utc-date-to-time-stamp';
import areaService from '@services/area.service';
import { IArea } from '@servicesTypes/area.type';
import moment from 'moment';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import AddEventCategoryForm from '@/modules/Events/Category/_Components/AddEventCategoryForm';

interface EventDetailsFormProps {
  nextStep: () => void;
  prevStep: () => void;
  eventData: IEventCategoryForm;
  eventMutate: KeyedMutator<IResponsePayload<any[]>>;
  setEventData: Dispatch<SetStateAction<IEventCategoryForm>>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}
export default function EventDetailsForm({
  prevStep,
  eventData,
  eventMutate,
  setEventData,
  setOpenEventSheet,
}: EventDetailsFormProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const [openAddGategoryEvent, setOpenAddGategoryEvent] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  const [isloading, setIsLoading] = useState(false);

  console.log({ eventData });

  const form = useForm({
    resolver: yupResolver(eventService.eventDetailsFormFieldsSchemas),
    defaultValues: {
      eventCategories:
        eventData?.eventCategories?.map((e) => ({ value: e?.value, label: e?.label })) || undefined,
      eventPricingType:
        eventData?.eventPricingType === undefined
          ? undefined
          : {
              label: eventData?.eventPricingType?.value || undefined,
              value: eventData?.eventPricingType?.value || undefined,
            },
      price: eventData?.price || undefined,
      currency:
        eventData?.currency === undefined
          ? undefined
          : {
              label: eventData?.currency?.label,
              value: eventData?.currency?.label,
            },
      eventType:
        eventData?.eventType === undefined
          ? undefined
          : {
              label: eventData?.eventType?.value,
              value: eventData?.eventType?.value,
            },
      onlineMeetLink: eventData?.onlineMeetLink || undefined,
      city:
        eventData?.placeLocation?.city?.label === undefined
          ? undefined
          : {
              label: eventData?.placeLocation?.city?.label?.toString(),
              value: eventData?.placeLocation?.city?.value,
            },
      country:
        eventData?.placeLocation?.country?.label === undefined
          ? undefined
          : {
              label: eventData?.placeLocation?.country?.label?.toString(),
              value: eventData?.placeLocation?.country?.value,
            },
      street: eventData?.placeLocation?.street || undefined,
    },
  });
  const eventPricingType = form.watch('eventPricingType');
  const eventType = form.watch('eventType');
  const countryId = form.watch('country.value');

  const { data: currenieOptions, isLoading: currenieloading } = useSWR(['get-all-currencies'], () =>
    productService.getAllCurrencies().then((data) => data?.payload?.data)
  );

  const {
    data: eventCategoryOptions,
    isLoading: eventCategoryloading,
    mutate: eventCategoryMutate,
  } = useSWR(['get-all-eventCategory'], () =>
    eventService.eventCategory().then((data) => data?.payload?.data)
  );

  const { data: contriesOptions, isLoading: contriesloading } = useSWR(['get-all-contries'], () =>
    areaService.contriesList().then((data) => data?.payload?.data as IArea[])
  );

  const { data: citiesOptions, isLoading: citiesloading } = useSWR(
    ['get-all-cities', countryId],
    () =>
      countryId &&
      areaService.citiesList({ countryId }).then((data) => data?.payload?.data as IArea[])
  );

  const currencyOptions =
    currenieOptions &&
    currenieOptions?.map((currency) => ({
      label: currency?.currency,
      value: currency?._id,
    }));

  const categoryOptions =
    eventCategoryOptions?.length &&
    eventCategoryOptions?.map((eventCategory) => ({
      label: eventCategory?.name,
      value: eventCategory?._id,
    }));
  const contryOptions =
    contriesOptions?.length &&
    contriesOptions?.map((eventCategory) => ({
      label: eventCategory?.name?.en,
      value: eventCategory?._id,
    }));
  const cityOptions =
    citiesOptions?.length &&
    citiesOptions?.map((eventCategory) => ({
      label: eventCategory?.name?.en,
      value: eventCategory?._id,
    }));

  useEffect(() => {
    if (eventId) {
      form.setValue(
        'eventCategories',
        eventData?.eventCategories?.map((e) => ({ value: e?.value, label: e?.label }))
      );
      form.setValue('eventPricingType', {
        label: eventData?.eventPricingType?.value,
        value: eventData?.eventPricingType?.value,
      });
      form.setValue('price', eventData?.price);
      form.setValue(
        'currency',
        eventData?.currency
          ? {
              label: eventData?.currency?.label,
              value: eventData?.currency?.label,
            }
          : undefined
      );
      form.setValue('eventType', {
        label: eventData?.eventType?.value || undefined,
        value: eventData?.eventType?.value || undefined,
      });
      form.setValue('onlineMeetLink', eventData?.onlineMeetLink);
      form.setValue('street', eventData?.placeLocation?.street);
      form.setValue(
        'country',
        eventData?.placeLocation?.country?.label
          ? {
              label: eventData?.placeLocation?.country?.label?.toString() || undefined,
              value: eventData?.placeLocation?.country?.value || undefined,
            }
          : undefined
      );
      form.setValue(
        'city',
        eventData?.placeLocation?.city?.label
          ? {
              label: eventData?.placeLocation?.city?.label?.toString() || undefined,
              value: eventData?.placeLocation?.city?.value || undefined,
            }
          : undefined
      );
    }
  }, []);

  useEffect(() => {
    if (eventId && eventPricingType?.value === 'free') {
      // Reset price and currency when eventPricingType changes during editing and not 'free'
      form.setValue('price', null);
      form.setValue('currency', null);
    }
  }, [eventPricingType, eventId]);

  useEffect(() => {
    if (eventId && eventType?.value === 'virtual') {
      // Reset street, country, city when eventType changes during editing and eventType is 'offline'
      form.setValue('street', null);
      form.setValue('country', null);
      form.setValue('city', null);
    }
  }, [eventType, eventId]);

  useEffect(() => {
    if (eventId && eventType?.value === 'offline') {
      // Reset onlineMeetLink when eventType changes during editing and eventType is 'virtual'
      form.setValue('onlineMeetLink', undefined);
    }
  }, [eventType, eventId]);
  const handelOnSubmit = (values) => {
    setIsLoading(true);
    setEventData({ ...values, ...eventData });
    // Convert startDate string to a Date object
    const startDateObj = new Date(eventData?.startDate);
    // Set the time part of startDate to the specified startTime
    // eslint-disable-next-line no-unsafe-optional-chaining
    const [hours, minutes] = eventData?.startTime.split(':');
    startDateObj.setHours(parseInt(hours, 10));
    startDateObj.setMinutes(parseInt(minutes, 10));
    // Format the modified startDate back into a string
    const formattedStartDate = startDateObj.toString();

    const body = {
      presenterName: eventData?.presenterName,
      title: eventData?.title,
      description: eventData?.description,
      capacity: eventData?.capacity,
      startDate: `${new Date(formattedStartDate).getTime()}`,
      endDate: formateUtsDateToTimeStamp(eventData?.endDate).toString(),
      media: eventData?.media?.map((e) => e),
      eventCategories: values?.eventCategories?.map((e) => e?.value) || undefined,
      eventType: values?.eventType?.value || undefined,
      eventPricingType: values?.eventPricingType?.value || undefined,
      price: parseInt(values?.price) || undefined,
      currency: values?.currency?.label || undefined,
      placeLocation: values?.street
        ? {
            street: values?.street,
            country: values?.country?.value,
            city: values?.city?.value,
          }
        : undefined,
      onlineMeetLink: values?.onlineMeetLink || undefined,
      regionType: eventData?.regionType?.value,
    };
    const api = eventId ? eventService.editEvent(eventId, body) : eventService.addEnevt(body);
    api
      .then(() => {
        setOpenEventSheet(false);
        setSearchParams({});
        eventMutate();
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex w-full flex-col gap-5" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <div>
            <FormField
              key="eventCategories"
              control={form.control}
              name="eventCategories"
              render={({ field }) => (
                <MinaSelect
                  label="Select Categoty"
                  isMulti
                  field={{ ...field }}
                  placeholder="Select Categoty"
                  isLoading={eventCategoryloading}
                  options={categoryOptions}
                  withFormMessage
                />
              )}
            />
            <div className="flex justify-start">
              <Button
                onClick={() => setOpenAddGategoryEvent(true)}
                className="w-fit"
                variant="tertiary">
                + Add new category
              </Button>
            </div>
          </div>
          {eventService?.eventDetailsFormFields?.map(
            ({ key, label, type, placeholder, min, options }: any) => {
              // Determine if the field should be rendered based on selected options
              let shouldRenderField = true;
              if (key === 'price' || key === 'currency') {
                shouldRenderField =
                  eventPricingType !== undefined &&
                  eventPricingType !== null &&
                  eventPricingType?.value !== 'free';
              } else if (key === 'street' || key === 'country' || key === 'city') {
                shouldRenderField =
                  eventType !== undefined && eventType !== null && eventType?.value === 'offline';
              } else if (key === 'onlineMeetLink') {
                shouldRenderField =
                  eventType !== undefined && eventType !== null && eventType?.value === 'virtual';
              }
              // Render the field only if shouldRenderField is true
              return shouldRenderField ? (
                <FormField
                  key={key}
                  control={form.control}
                  name={key as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{label}</FormLabel>
                      <FormControl>
                        {type === 'select' ? (
                          <MinaSelect
                            field={field as any}
                            placeholder={placeholder}
                            isLoading={currenieloading || contriesloading || citiesloading}
                            options={
                              key === 'currency'
                                ? currencyOptions
                                : key === 'country'
                                ? contryOptions
                                : key === 'city'
                                ? cityOptions
                                : options
                            }
                          />
                        ) : (
                          <Input type={type} min={min} placeholder={placeholder} {...field} />
                        )}
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : null; // Return null if field should not be rendered
            }
          )}
          <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
            <div>
              <Button
                variant="tertiary"
                type="button"
                className="h-[48px]"
                onClick={() => {
                  setOpenEventSheet(false);
                  setEventData(null);
                }}>
                Cancel
              </Button>
            </div>
            <div className="flex gap-5 ">
              <Button
                variant="secondary"
                className="h-[48px] w-fit"
                onClick={() => {
                  prevStep();
                  setEventData(eventData);
                }}>
                Back to Info
              </Button>
              <Button loading={isloading} type="submit" className="h-[48px] !w-44 ">
                {eventId ? 'Edit' : 'Add'}
              </Button>
            </div>
          </div>
        </form>
      </Form>
      <MainModal open={openAddGategoryEvent} onOpenChange={() => setOpenAddGategoryEvent(false)}>
        <AddEventCategoryForm
          isModal
          categoryMutate={eventCategoryMutate}
          setOpenAddGategoryEvent={setOpenAddGategoryEvent}
        />
      </MainModal>
    </div>
  );
}
