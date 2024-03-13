import { yupResolver } from '@hookform/resolvers/yup';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { Button, MainImagesListUpload, MinaSelect, MultiTextFields, TostMessage } from '@UI/index';
import marktingService from '@services/markting.service';
import productService from '@services/product.service';
import useSWR, { KeyedMutator } from 'swr';
import { IMarktingService } from '@servicesTypes/markting.types';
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
import AdminFormSkeleton from '@/modules/Management/Admins/_Components/AdminFormSkeleton';

interface IAddServiceFormProps {
  marktingServiceMutate: KeyedMutator<IResponsePayload<any[]>>;
  setOpenServiceSheet: Dispatch<SetStateAction<boolean>>;
}

export default function AddServiceForm({
  marktingServiceMutate,
  setOpenServiceSheet,
}: IAddServiceFormProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const serviceId = searchParams.get('serviceId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({ resolver: yupResolver(marktingService.addMarktingServiceSchema) });

  const marketingServiceCategoryId = form.watch('marketingServiceCategoryId')?.value;

  const { data: currenieOptions, isLoading: currenieloading } = useSWR(['get-all-currenie'], () =>
    productService.getAllCurrencies().then((data) => data?.payload.data)
  );

  const { data: marktingCategoryList, isLoading: marktingCategoryloading } = useSWR(
    ['get-all-markting-Category'],
    () => marktingService.marktingCategoryList().then((data) => data?.payload?.data)
  );

  const { data: marktingSubCategoryList, isLoading: marktingSubCategoryloading } = useSWR(
    ['get-all-markting-Sub-Category', marketingServiceCategoryId],
    () =>
      marketingServiceCategoryId &&
      marktingService
        .marktingSubCategoryList({
          marketingServiceCategoryId,
        })
        .then((data) => data?.payload?.data)
  );
  const {
    data: marktingServiceByIdData,
    isLoading: marktingServiceByIdDataloading,
    mutate: marktingServiceByIdMutate,
  } = useSWR(
    ['get-markting-service-by-id', serviceId],
    () =>
      serviceId &&
      marktingService
        .MarktingServiceById(serviceId)
        .then((data) => data?.payload?.data as IMarktingService)
  );

  const currencyOptions = currenieOptions?.map((currency) => ({
    label: currency?.currency,
    value: currency?._id,
  }));

  const marktingCategoryOptions = marktingCategoryList
    ? marktingCategoryList?.map((e) => ({
        label: (
          <div className="flex items-center gap-2">
            <img className="h-10 w-10 rounded-full object-cover" src={e?.pictureUrl} />
            <p>{e?.name}</p>
          </div>
        ),
        value: e?._id,
      }))
    : undefined;

  const marktingSubCategoryOptions = marktingSubCategoryList
    ? marktingSubCategoryList?.map((e) => ({
        label: (
          <div className="flex items-center gap-2">
            <img className="h-10 w-10 rounded-full object-cover" src={e?.pictureUrl} />
            <p>{e?.name}</p>
          </div>
        ),
        value: e?._id,
      }))
    : undefined;

  const handelOnSubmit = (values) => {
    const body = {
      title: values?.title,
      description: values?.description,
      price: +values?.price,
      currency: values?.currency?.label,
      marketingServiceCategoryId: values?.marketingServiceCategoryId?.value,
      marketingServiceSubCategoryId: values?.marketingServiceSubCategoryId?.value,
      itemsOffered: values?.itemsOffered,
      images: values?.images,
    };
    setIsLoading(true);
    const api = serviceId
      ? marktingService.editMarktingService(serviceId, body)
      : marktingService.addMarktingService(body);
    api
      .then(() => {
        setOpenServiceSheet(false);
        setSearchParams({});
        marktingServiceMutate();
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
    if (marktingServiceByIdData) {
      form.setValue('title', marktingServiceByIdData?.title);
      form.setValue('description', marktingServiceByIdData?.description);
      form.setValue('price', marktingServiceByIdData?.price);
      form.setValue(
        'currency',
        marktingServiceByIdData?.currency
          ? { value: null, label: marktingServiceByIdData?.currency }
          : undefined
      );
      form.setValue(
        'marketingServiceCategoryId',
        marktingServiceByIdData?.marketingServiceCategory
          ? {
              value: marktingServiceByIdData?.marketingServiceCategory?._id,
              label: (
                <div className="flex items-center gap-2">
                  <img
                    className="h-10 w-10 rounded-full object-cover"
                    src={marktingServiceByIdData?.marketingServiceCategory?.pictureUrl}
                  />
                  <p>{marktingServiceByIdData?.marketingServiceCategory?.name}</p>
                </div>
              ),
            }
          : null
      );
      form.setValue(
        'marketingServiceSubCategoryId',
        marktingServiceByIdData?.marketingServiceSubCategory
          ? {
              value: marktingServiceByIdData?.marketingServiceSubCategory?._id,
              label: (
                <div className="flex items-center gap-2">
                  <img
                    className="h-10 w-10 rounded-full object-cover"
                    src={marktingServiceByIdData?.marketingServiceSubCategory?.pictureUrl}
                  />
                  <p>{marktingServiceByIdData?.marketingServiceSubCategory?.name}</p>
                </div>
              ),
            }
          : null
      );
      form.setValue(
        'itemsOffered',
        marktingServiceByIdData?.itemsOffered?.map((e) => e)
      );
      form.setValue(
        'images',
        marktingServiceByIdData?.images?.map((e) => e)
      );
    }
  }, [marktingServiceByIdData, serviceId]);

  useEffect(() => {
    marktingServiceByIdMutate();
  }, [serviceId]);

  if (marktingServiceByIdDataloading) return <AdminFormSkeleton />;

  return (
    <div className="h-[calc(100vh-50px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            key="title"
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter service title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            key="description"
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Enter service description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            key="price"
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service price</FormLabel>
                <FormControl>
                  <Input placeholder="Enter service price" type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            key="currency"
            control={form.control}
            name="currency"
            render={({ field }) => (
              <MinaSelect
                field={field as any}
                label="Select currency"
                placeholder="Select currency"
                isLoading={currenieloading}
                options={currencyOptions}
                withFormMessage
              />
            )}
          />
          <FormField
            key="marketingServiceCategoryId"
            control={form.control}
            name="marketingServiceCategoryId"
            render={({ field }) => (
              <MinaSelect
                field={field as any}
                label="Select category"
                placeholder="Select category"
                isLoading={marktingCategoryloading}
                options={marktingCategoryOptions}
                withFormMessage
              />
            )}
          />
          <FormField
            key="marketingServiceSubCategoryId"
            control={form.control}
            name="marketingServiceSubCategoryId"
            render={({ field }) => (
              <MinaSelect
                field={field as any}
                label="Select sub category"
                placeholder="Select sub category"
                isLoading={marktingSubCategoryloading}
                options={marktingSubCategoryOptions}
                withFormMessage
              />
            )}
          />
          <FormField
            key="itemsOffered"
            control={form.control}
            name="itemsOffered"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Items offered</FormLabel>
                <FormControl>
                  <MultiTextFields placeholder="Enter service price" field={{ ...field }} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="images"
            render={({ field }) => (
              <MainImagesListUpload
                api={marktingService.uploadMarktingService}
                field={field as any}
                title="images"
                textButton="+ Add more"
              />
            )}
          />

          <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {serviceId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
