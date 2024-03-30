import { Dispatch, SetStateAction, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import eventService from '@services/event.service';
import { IEventCategoryForm } from '@servicesTypes/event.types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, InputTimePicker, MainDatePicker, MinaSelect } from '@UI/index';
import MainIMediaListUpload from '@UI/ImagesUpload/MainIMediaListUpload';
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
import { Textarea } from '@/shadecn/components/ui/textarea';

interface EventInfoFormProps {
  nextStep: () => void;
  eventData: IEventCategoryForm;
  setEventData: Dispatch<SetStateAction<IEventCategoryForm>>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}

export default function EventInfoForm({
  nextStep,
  eventData,
  setEventData,
  setOpenEventSheet,
}: EventInfoFormProps) {
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  const form = useForm({
    resolver: yupResolver(eventService.eventInfoFormFieldSchemas),
    defaultValues: {
      presenterName: eventData?.presenterName || '',
      title: eventData?.title || '',
      description: eventData?.description || '',
      capacity: eventData?.capacity || 0,
      startTime: eventData?.startDate || '',
      startDate: eventData?.startDate || '',
      endDate: eventData?.endDate || '',
      regionType: eventData?.regionType
        ? {
            label: eventData?.regionType?.label?.toString(),
            value: eventData?.regionType?.value,
          }
        : null,
      media: eventData?.media || null,
    },
  });

  const handelOnSubmit = (values) => {
    setEventData({ ...eventData, ...values });
    nextStep();
  };

  useEffect(() => {
    if (eventData || eventId) {
      form.setValue('presenterName', eventData?.presenterName);
      form.setValue('title', eventData?.title);
      form.setValue('description', eventData?.description);
      form.setValue('capacity', eventData?.capacity);
      form.setValue(
        'startTime',
        eventData?.startDate ? moment(eventData.startDate).utc().format('HH:mm') : undefined
      );
      form.setValue('startDate', eventData?.startDate);
      form.setValue('endDate', eventData?.endDate);
      form.setValue(
        'regionType',
        eventData?.regionType
          ? {
              label: eventData?.regionType?.value?.toString(),
              value: eventData?.regionType?.value,
            }
          : undefined
      );
      form.setValue('media', eventData?.media);
    }
  }, [eventData, eventId]);

  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex w-full flex-col gap-5" onSubmit={form.handleSubmit(handelOnSubmit)}>
          {eventService?.eventInfoFormFields?.map(
            ({ key, label, type, placeholder, min, options }: any) => (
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
                          isLoading={false}
                          options={options}
                        />
                      ) : type === 'time' ? (
                        <InputTimePicker field={field as any} placeholder={placeholder} />
                      ) : type === 'date' ? (
                        <MainDatePicker field={field as any} placeholder={placeholder} />
                      ) : type === 'media' ? (
                        <MainIMediaListUpload
                          api={eventService.uploadEventMedia}
                          field={field as any}
                          textButton="+ Add more"
                        />
                      ) : type === 'textArea' ? (
                        <Textarea placeholder={placeholder} {...field} />
                      ) : (
                        <Input type={type} min={min} placeholder={placeholder} {...field} />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )
          )}
          <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
            <div className="flex w-full justify-between">
              <div className="flex-grow">
                <Button
                  onClick={() => setOpenEventSheet(false)}
                  variant="tertiary"
                  type="button"
                  className="h-[48px]  ">
                  Cancel
                </Button>
              </div>
              <div className="flex-grow">
                <Button type="submit" className="h-[48px]  flex-grow ">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
