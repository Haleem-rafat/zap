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
  setOpenCategorySheet: Dispatch<SetStateAction<boolean>>;
  categoryMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function CategoryForm({
  setOpenCategorySheet,
  categoryMutate,
}: ICategoryFormProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryId = searchParams.get('categoryId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const {
    data: categoryIdByIdData,
    isLoading: categoryIdIsLoading,
    mutate: categoryIdMutate,
  } = useSWR(
    ['category-by-id', categoryId],
    () =>
      categoryId &&
      categoryService
        .getCategoryById(categoryId)
        .then(({ payload }) => payload?.data as ICategoryList)
  );

  const form = useForm({ resolver: yupResolver(categoryService.addNewCategorySchema) });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const body = {
      name: {
        en: values.nameEn,
        ar: values.nameAr,
      },
      pictureUrl: values.pictureUrl,
    };

    const api = categoryId
      ? categoryService.editCategory(categoryId, body)
      : categoryService.addNewCategory(body);
    api
      .then(() => {
        setOpenCategorySheet(false);
        setSearchParams({});
        categoryMutate();
        categoryIdMutate();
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
      form.setValue('nameEn', categoryIdByIdData?.name.en);
      form.setValue('nameAr', categoryIdByIdData?.name.ar);
      form.setValue('pictureUrl', categoryIdByIdData?.pictureUrl);
    }
  }, [categoryIdByIdData, categoryId]);

  if (categoryIdIsLoading)
    return (
      <div className="relative">
        <ThreeDotsLoader />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-5 w-full " />
          <Skeleton className="h-5 w-full " />
          <Skeleton className="h-5 w-full " />
          <Skeleton className="h-5 w-full " />
          <Skeleton className="h-5 w-full " />
        </div>
      </div>
    );

  return (
    <div className="h-[calc(100vh-100px)] pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            control={form.control}
            name="pictureUrl"
            render={({ field }) => (
              <MainImageUpload
                api={categoryService.uploadImage}
                field={field as any}
                allowedFileTypes="JPG"
                hint="JPG, PNG, SVG..."
                title={'Category picture'}
                textButton={'+ Add  photo'}
              />
            )}
          />
          <FormField
            key="nameEn"
            control={form.control}
            name="nameEn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>English name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter name of role" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            key="nameAr"
            control={form.control}
            name="nameAr"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Arabic name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter name of role" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {categoryId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
