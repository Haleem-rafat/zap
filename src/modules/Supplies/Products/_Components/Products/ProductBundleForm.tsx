import { Button, MainImagesListUpload, MainVideoUpload, MinaSelect } from '@UI/index';
import { yupResolver } from '@hookform/resolvers/yup';
import productService from '@services/product.service';
import { IProductBundelStoredData } from '@servicesTypes/product.type';
import { Dispatch, SetStateAction } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import { Textarea } from '@/shadecn/components/ui/textarea';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';

interface IProductBundleFormProps {
  nextStep: () => void;
  productsBundleData: IProductBundelStoredData;
  setProductsBundleData: Dispatch<SetStateAction<IProductBundelStoredData>>;
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
}

export default function ProductBundleForm({
  nextStep,
  productsBundleData,
  setProductsBundleData,
  setOpenProductSheet,
}: IProductBundleFormProps): JSX.Element {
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
    resolver: yupResolver(productService.AddProductBundelSchemas),
    defaultValues: {
      titleEn: productsBundleData?.titleEn || '',
      titleAr: productsBundleData?.titleAr || '',
      descriptionEn: productsBundleData?.descriptionEn || '',
      descriptionAr: productsBundleData?.descriptionAr || '',
      currency:
        {
          label: productsBundleData?.currency?.label,
          value: productsBundleData?.currency?.value,
        } || undefined,
      quantityInStock: productsBundleData?.quantityInStock || undefined,
      price: productsBundleData?.price || undefined,
      images: productsBundleData?.images?.map((e) => e) || undefined,
      video: productsBundleData?.video || undefined,
    },
  });

  const handelOnSubmit = (values) => {
    setProductsBundleData(() => ({ ...productsBundleData, ...values }));
    nextStep();
  };
  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          {productService.AddProductBundelFields.map(({ key, label, type, placeholder, min }) => (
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
                setProductsBundleData(null);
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
