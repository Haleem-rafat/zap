import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

import useSWR from 'swr';
import { AxiosError } from 'axios';
import productService from '@services/product.service';
import { ICustomError } from '@app/api/api-types';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';

import { Button, TostMessage } from '@UI/index';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shadecn/components/ui/accordion';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import { Input } from '@/shadecn/components/ui/input';

export default function ProductShipping() {
  const [openFeesSheet, setOpenFeesSheet] = useState(false);
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm();

  const {
    data: productshippingData,
    mutate: productshippingDataMutate,
    isLoading: productshippingDataloading,
  } = useSWR(['get-product-shipping'], () =>
    productService.getProductShipping().then(({ payload }) => payload?.data)
  );

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const body = {
      shippingFees: +values?.shippingFees,
    };
    productService
      .updateProductShipping(body)
      .then(() => {
        setOpenFeesSheet(false);

        productshippingDataMutate();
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

  useEffect(() => {
    form.setValue('shippingFees', productshippingData?.shippingFees);
  }, [productshippingData]);

  return (
    <div className="relative mt-5">
      {productshippingDataloading && <ThreeDotsLoader />}
      <div className="w-full rounded-md bg-white p-8 shadow-sm ">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">Shipping feese</h1>
        </div>
        <div>
          <Accordion key={productshippingData?._id} type="single" collapsible>
            <AccordionItem value={productshippingData?.shippingFees}>
              <AccordionTrigger className="font-medium ">Feese is</AccordionTrigger>
              <AccordionContent className="flex items-center justify-between">
                <div>{`${productshippingData?.shippingFees} AED`}</div>
                <div>
                  <Button onClick={() => setOpenFeesSheet(true)} variant="tertiary">
                    Edit feese
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <Sheet open={openFeesSheet} onOpenChange={() => setOpenFeesSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{'Edit fees'}</SheetTitle>
            <div className="relative h-[calc(100vh-100px)] pt-5">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <FormField
                    key="shippingFees"
                    control={form.control}
                    name="shippingFees"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shipping fees</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Enter shipping feese" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="absolute bottom-0 w-full  ">
                    <Button type="submit" className="h-[48px]" loading={isloading}>
                      Update
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
