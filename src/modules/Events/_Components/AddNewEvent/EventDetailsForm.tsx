import { Button, MinaSelect } from '@UI/index';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import eventService from '@services/event.service';
import productService from '@services/product.service';
import useSWR from 'swr';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

interface EventDetailsFormProps {
  nextStep: () => void;
  prevStep: () => void;
  eventData: any;
  setEventData: Dispatch<any>;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}
export default function EventDetailsForm({
  nextStep,
  prevStep,
  eventData,
  setEventData,
  setOpenEventSheet,
}: EventDetailsFormProps) {
  const form = useForm({});
  const eventPricingType = form.watch('eventPricingType');
  const eventType = form.watch('eventType');
  const eventCategories = form.watch('eventCategories');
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
  const {
    data: eventSubCategoryOptions,
    isLoading: eventSubCategoryloading,
    mutate: eventSubCategoryMutate,
  } = useSWR(
    ['get-all-eventSubCategory', eventCategories],
    () =>
      eventCategories?.map((e) => e?.value) &&
      eventService
        .eventSubCategory(eventCategories?.map((e) => e?.value))
        .then((data) => data?.payload.data)
  );
  console.log(eventSubCategoryOptions);

  const currencyOptions = currenieOptions?.map((currency) => ({
    label: currency?.currency,
    value: currency?._id,
  }));

  const categoryOptions = eventCategoryOptions?.map((eventCategory) => ({
    label: eventCategory?.name,
    value: eventCategory?._id,
  }));
  const subCategoryOptions = eventSubCategoryOptions?.map((eventSubCategory) => ({
    label: eventSubCategory?.name,
    value: eventSubCategory?._id,
  }));

  console.log(subCategoryOptions);

  const handelOnSubmit = (values) => {
    setEventData(values);
    nextStep();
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
                  isMulti
                  field={field as any}
                  placeholder="Selct Categoty"
                  isLoading={eventCategoryloading}
                  options={categoryOptions}
                />
              )}
            />
            <div className="flex justify-start">
              <Button className="w-fit" variant="tertiary">
                + Add new category
              </Button>
            </div>
          </div>
          <div>
            <FormField
              key="eventSubCategory"
              control={form.control}
              name="eventSubCategory"
              render={({ field }) => (
                <MinaSelect
                  isMulti
                  field={field as any}
                  placeholder="Selct Sub Category"
                  options={subCategoryOptions}
                />
              )}
            />
            <div className="flex justify-start">
              <Button className="w-fit" variant="tertiary">
                + Add new sub category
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
              <Button type="submit" className="h-[48px] !w-44 ">
                Next
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
