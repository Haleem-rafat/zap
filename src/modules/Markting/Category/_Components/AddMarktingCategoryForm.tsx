import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { Button, MainImageUpload, TostMessage } from '@UI/index';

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
  setOpenAddGategoryEvent?: Dispatch<SetStateAction<boolean>>;
  categoryMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function AddMarktingCategoryForm({
  isModal = false,
  oldData,
  setOpenCategorySheet,
  setOpenAddGategoryEvent,
  categoryMutate,
}: ICategoryFormProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryId = searchParams.get('categoryId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({ resolver: yupResolver(marktingService.addMarktingCategorySchema) });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const api = categoryId
      ? marktingService.editMarktingCategory(categoryId, values)
      : marktingService.addMarktingCategory(values);
    api
      .then(() => {
        isModal && setOpenAddGategoryEvent(false);
        !isModal && setOpenCategorySheet(false);
        setSearchParams({});
        categoryMutate();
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
    if (categoryId) {
      form.setValue('name', oldData?.name);
      form.setValue('pictureUrl', oldData?.pictureUrl);
    }
  }, [categoryId]);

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
            name="pictureUrl"
            render={({ field }) => (
              <MainImageUpload
                api={marktingService.uploadCategoryMarkting}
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
              {categoryId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
