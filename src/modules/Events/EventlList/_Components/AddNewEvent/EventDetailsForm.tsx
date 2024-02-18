import { Button, MinaSelect, TostMessage } from '@UI/index';
import eventService from '@services/event.service';
import productService from '@services/product.service';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useSWR, { KeyedMutator } from 'swr';
import { IEventCategoryForm } from '@servicesTypes/event.types';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { formateUtsDateToTimeStamp } from '@app/utils/formate-utc-date-to-time-stamp';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';

interface EventDetailsFormProps {
  nextStep: () => void;
  prevStep: () => void;
  eventData: IEventCategoryForm;
  eventMutate: KeyedMutator<IResponsePayload<any[]>>;
  setEventData: Dispatch<SetStateAction<IEventCategoryForm>>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}
export default function EventDetailsForm({
  nextStep,
  prevStep,
  eventData,
  eventMutate,
  setEventData,
  setOpenEventSheet,
}: EventDetailsFormProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const eventId = searchParams.get('eventId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const form = useForm({
    resolver: yupResolver(eventService.eventDetailsFormFieldsSchemas),
  });
  const eventPricingType = form.watch('eventPricingType');
  const eventType = form.watch('eventType');

  const {
    data: currenieOptions,
    isLoading: currenieloading,
    mutate: currenieMutate,
  } = useSWR(['get-all-currenie'], () =>
    productService.getAllCurrenie().then((data) => data?.payload.data)
  );
  const {
    data: eventCategoryOptions,
    isLoading: eventCategoryloading,
    mutate: eventCategoryMutate,
  } = useSWR(['get-all-eventCategory'], () =>
    eventService.eventCategory().then((data) => data?.payload.data)
  );

  const currencyOptions =
    currenieOptions &&
    currenieOptions?.map((currency) => ({
      label: currency?.currency,
      value: currency?._id,
    }));

  const categoryOptions =
    eventCategoryOptions &&
    eventCategoryOptions?.map((eventCategory) => ({
      label: eventCategory?.name,
      value: eventCategory?._id,
    }));

  useEffect(() => {
    form.setValue(
      'eventCategories',
      eventData?.eventCategories?.map((e) => ({ value: e?.value, label: e?.label }))
    );
    form.setValue('eventPricingType', eventData?.eventPricingType?.);
    form.setValue('description', eventData?.description);
    form.setValue('capacity', eventData?.capacity);
    form.setValue('startDate', eventData?.startDate);
    form.setValue('endDate', eventData?.endDate);
    form.setValue('media', eventData?.media);
  }, [eventId, eventData]);

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    setEventData({ ...values, ...eventData });
    const body = {
      presenterName: eventData?.presenterName,
      title: eventData?.title,
      description: eventData?.description,
      capacity: eventData?.capacity,
      startDate: formateUtsDateToTimeStamp(eventData?.startDate).toString(),
      endDate: formateUtsDateToTimeStamp(eventData?.endDate).toString(),
      media: eventData?.media?.map((e) => e),
      eventCategories: values?.eventCategories?.map((e) => e?.value),
      eventType: values?.eventType?.value,
      eventPricingType: values?.eventPricingType?.value,
      price: parseInt(values?.price) || undefined,
      currency: values?.currency?.label || undefined,
      placeLocation: values?.street
        ? {
            street: values?.street,
          }
        : undefined,
      onlineMeetLink: values?.onlineMeetLink || undefined,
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
              <Button className="w-fit" variant="tertiary">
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
              } else if (key === 'street') {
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
                            isLoading={currenieloading}
                            options={key === 'currency' ? currencyOptions : options}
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
                Add
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
