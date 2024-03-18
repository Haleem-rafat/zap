import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';

import { yupResolver } from '@hookform/resolvers/yup';
import productService from '@services/product.service';
import { IProductStoredData } from '@servicesTypes/product.type';

import { Button, MainImagesListUpload, MainVideoUpload, MinaSelect } from '@UI/index';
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
import { Textarea } from '@/shadecn/components/ui/textarea';

interface IProductFormProps {
  nextStep: () => void;
  productsData: IProductStoredData;
  setProductsData: Dispatch<SetStateAction<IProductStoredData>>;
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
}

export default function ProductForm({
  nextStep,
  productsData,
  setProductsData,
  setOpenProductSheet,
}: IProductFormProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const {
    data: currenieOptions,
    isLoading: currenieloading,
    mutate: currenieMutate,
  } = useSWR(['get-all-currenie'], () =>
    productService.getAllCurrencies().then((data) => data?.payload.data)
  );

  const currencyOptions = currenieOptions?.map((currency) => ({
    label: currency?.currency,
    value: currency?._id,
  }));

  const form = useForm({
    resolver: yupResolver(productService.addInfoProductSchemas),
    defaultValues: {
      titleEn: productsData?.titleEn || '',
      titleAr: productsData?.titleAr || '',
      descriptionEn: productsData?.descriptionEn || '',
      descriptionAr: productsData?.descriptionAr || '',
      currency: productsData?.currency?.label
        ? { label: productsData?.currency?.label, value: productsData?.currency?.value }
        : undefined,
      price: productsData?.price || undefined,
      images: productsData?.images?.map((e) => e) || undefined,
      video: productsData?.video || undefined,
    },
  });

  const handelOnSubmit = (values) => {
    setProductsData(() => ({ ...productsData, ...values }));
    nextStep();
  };

  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          {productService.productInfoformFields.map(({ key, label, type, placeholder, min }) => (
            <FormField
              key={key}
              control={form.control}
              name={key as any}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{label}</FormLabel>
                  <FormControl>
                    {type === 'textarea' ? (
                      <Textarea placeholder={placeholder} {...field} />
                    ) : type === 'select' ? (
                      <MinaSelect
                        field={field}
                        placeholder={placeholder}
                        options={currencyOptions}
                        isLoading={currenieloading}
                      />
                    ) : (
                      <Input type={type} min={min} placeholder={placeholder} {...field} />
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <FormField
            control={form.control}
            name="images"
            render={({ field }) => (
              <MainImagesListUpload
                api={productService.uploadImage}
                field={field as any}
                title="images"
                textButton="+ Add more"
              />
            )}
          />

          <FormField
            control={form.control}
            name="video"
            render={({ field }) => (
              <MainVideoUpload
                api={productService.uploadImage}
                field={field as any}
                title="video"
              />
            )}
          />

          <div className="absolute bottom-0 left-0 flex w-full gap-10 border-t bg-white px-6 py-4">
            <Button
              variant="secondary"
              type="button"
              className="h-[48px]"
              onClick={() => {
                setOpenProductSheet(false);
                setProductsData(null);
              }}>
              Cancel
            </Button>
            <Button type="submit" className="h-[48px]">
              Next
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
