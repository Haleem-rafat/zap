import { useForm } from 'react-hook-form';
import { MainDatePicker, MinaSelect, Button } from '@UI/index';
import { Dispatch, SetStateAction } from 'react';
import offersService from '@services/offers.service';
import { IOfferData } from '@servicesTypes/offer.types';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

interface IOfferFormProps {
  nextStep: () => void;
  offerData: IOfferData;
  setOfferData: Dispatch<SetStateAction<IOfferData>>;
  setOpenOfferSheet: Dispatch<SetStateAction<boolean>>;
}

export default function OfferForm({
  nextStep,
  offerData,
  setOfferData,
  setOpenOfferSheet,
}: IOfferFormProps): JSX.Element {
  const form = useForm({
    resolver: yupResolver(offersService.addOfferschemas),
    defaultValues: {
      name: offerData?.name || '',
      discountType: offerData?.discountType || undefined,
      discount: offerData?.discount || undefined,
      startDate: offerData?.startDate || undefined,
      expiryDate: offerData?.expiryDate || undefined,
    },
  });

  const handelOnSubmit = (values) => {
    setOfferData(() => ({ ...offerData, ...values }));
    nextStep();
  };

  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex w-full flex-col gap-5" onSubmit={form.handleSubmit(handelOnSubmit)}>
          {offersService?.offerFormFields?.map(
            ({ key, label, type, placeholder, options, min }: any) => (
              <FormField
                key={key}
                control={form.control}
                name={key as any}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{label}</FormLabel>
                    <FormControl>
                      {type === 'select' ? (
                        <div>
                          <MinaSelect
                            field={field as any}
                            placeholder={placeholder}
                            options={options}
                          />
                        </div>
                      ) : type === 'date' ? (
                        <div className="w-[300px]">
                          <MainDatePicker field={field as any} placeholder={placeholder} />
                        </div>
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
                  variant="tertiary"
                  type="button"
                  className="h-[48px]  "
                  onClick={() => {
                    setOfferData(null);
                    setOpenOfferSheet(false);
                  }}>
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
