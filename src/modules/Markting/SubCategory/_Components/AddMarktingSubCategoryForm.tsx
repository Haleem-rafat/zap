import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { Button, MainImageUpload, MinaSelect, TostMessage } from '@UI/index';

import { ICustomError, IResponsePayload } from '@app/api/api-types';

import { AxiosError } from 'axios';
import useSWR, { KeyedMutator } from 'swr';

import { yupResolver } from '@hookform/resolvers/yup';
import categoryService from '@services/category.service';
import { ICategoryList } from '@servicesTypes/category.types';
import { useSearchParams } from 'react-router-dom';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import eventService from '@services/event.service';
import marktingService from '@services/markting.service';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';

interface ICategoryFormProps {
  isModal?: boolean;
  oldData?: {
    name: string;
    pictureUrl: string;
  };
  setOpenCategorySheet?: Dispatch<SetStateAction<boolean>>;
  setOpenSubCategorySheet?: Dispatch<SetStateAction<boolean>>;
  subcategoryMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function AddMarktingSubCategoryForm({
  isModal = false,
  oldData,
  setOpenCategorySheet,
  setOpenSubCategorySheet,
  subcategoryMutate,
}: ICategoryFormProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();

  const subCategoryId = searchParams.get('subCategoryId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const {
    data: marktingCategoryList,
    isLoading: marktingCategoryloading,
    mutate: marktingCategoryMutate,
  } = useSWR(['get-all-marktingCategory'], () =>
    marktingService.marktingCategoryList().then((data) => data?.payload)
  );

  const marktingCategoryOptions = marktingCategoryList?.map((e) => ({
    label: <div></div>,
    value: e?._id,
  }));

  const form = useForm({ resolver: yupResolver(marktingService.addMarktingSubCategorySchema) });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const api = subCategoryId
      ? marktingService.editMarktingSubCategory(subCategoryId, values)
      : marktingService.addMarktingSubCategory(values);
    api
      .then(() => {
        isModal && setOpenSubCategorySheet(false);
        !isModal && setOpenCategorySheet(false);
        setSearchParams({});
        subcategoryMutate();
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
    if (subCategoryId) {
      form.setValue('name', oldData?.name);
      form.setValue('pictureUrl', oldData?.pictureUrl);
    }
  }, [subCategoryId]);

  // if ()
  //   return (
  //     <div className="relative">
  //       <ThreeDotsLoader />
  //       <div className="flex flex-col gap-4">
  //         <Skeleton className="h-5 w-full " />
  //         <Skeleton className="h-5 w-full " />
  //         <Skeleton className="h-5 w-full " />
  //         <Skeleton className="h-5 w-full " />
  //         <Skeleton className="h-5 w-full " />
  //       </div>
  //     </div>
  //   );

  return (
    <div className={isModal ? 'my-5' : 'relative h-[calc(100vh-100px)] pt-5'}>
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            control={form.control}
            name="marketingServiceCategoryId"
            render={({ field }) => (
              <MinaSelect
                field={field as any}
                placeholder="Select marketing service category"
                options={marktingCategoryOptions}
              />
            )}
          />
          <FormField
            control={form.control}
            name="pictureUrl"
            render={({ field }) => (
              <MainImageUpload
                api={marktingService.uploadCategorySubMarkting}
                field={field as any}
                allowedFileTypes="JPG"
                hint="JPG, PNG, SVG..."
                title={'Markting category picture'}
                textButton={'+ Add photo'}
              />
            )}
          />
          <FormField
            key="name"
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Markting category name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter markting category name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className={isModal ? 'mt-5' : 'absolute bottom-0 w-full'}>
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {subCategoryId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
