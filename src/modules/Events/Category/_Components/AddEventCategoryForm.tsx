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
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Switch } from '@/shadecn/components/ui/switch';

interface ICategoryFormProps {
  isModal?: boolean;
  oldData?: {
    name: string;
    pictureUrl: string;
    isForSubscribedUsers: boolean;
  };
  setOpenCategorySheet?: Dispatch<SetStateAction<boolean>>;
  setOpenAddGategoryEvent?: Dispatch<SetStateAction<boolean>>;
  categoryMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function AddEventCategoryForm({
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

  const form = useForm({ resolver: yupResolver(eventService.addEventCategorySchema) });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const api = categoryId
      ? eventService.editEventCategory(categoryId, values)
      : eventService.addEventCategory(values);
    api
      .then(() => {
        isModal && setOpenAddGategoryEvent(false);
        !isModal && setOpenCategorySheet(false);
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
      form.setValue('name', oldData?.name);
      form.setValue('pictureUrl', oldData?.pictureUrl);
      form.setValue('isForSubscribedUsers', oldData?.isForSubscribedUsers);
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
    <div className={isModal ? 'my-5' : ' h-[calc(100vh-100px)] pt-5'}>
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            control={form.control}
            name="pictureUrl"
            render={({ field }) => (
              <MainImageUpload
                api={eventService.uploadCategoryEvent}
                field={field as any}
                allowedFileTypes="JPG"
                hint="JPG, PNG, SVG..."
                title={'Event category picture'}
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
                <FormLabel>Event category name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter event category name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="isForSubscribedUsers"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-3xl border border-placeholder p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">For subscribed user</FormLabel>
                  <FormDescription>
                    Use this for subscribed user to relate this category{' '}
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div
            className={
              isModal
                ? 'mt-5'
                : 'absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4'
            }>
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {categoryId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
