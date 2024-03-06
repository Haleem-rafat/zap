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
import { IOption } from '@UI/MainSelect/MinaSelect';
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
  oldData?: {
    name: string;
    pictureUrl: string;
    marketingServiceCategoryId: IOption;
  };
  setOpenSubCategorySheet?: Dispatch<SetStateAction<boolean>>;
  subcategoryMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function AddMarktingSubCategoryForm({
  oldData,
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
    marktingService.marktingCategoryList().then((data) => data?.payload?.data)
  );

  const marktingCategoryOptions =
    marktingCategoryList &&
    marktingCategoryList?.map((e) => ({
      label: (
        <div className="flex items-center gap-2">
          <img className="h-10 w-10 rounded-full object-cover" src={e?.pictureUrl} />
          <p>{e?.name}</p>
        </div>
      ),
      value: e?._id,
    }));

  const form = useForm({ resolver: yupResolver(marktingService.addMarktingSubCategorySchema) });

  console.log(form.watch('marketingServiceCategoryId'));

  const handelOnSubmit = (values) => {
    const body = {
      pictureUrl: values?.pictureUrl,
      name: values?.name,
      marketingServiceCategoryId: values?.marketingServiceCategoryId?.value,
    };
    setIsLoading(true);
    const api = subCategoryId
      ? marktingService.editMarktingSubCategory(subCategoryId, body)
      : marktingService.addMarktingSubCategory(body);
    api
      .then(() => {
        setOpenSubCategorySheet(false);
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
      form.setValue('pictureUrl', oldData?.pictureUrl);
      form.setValue('name', oldData?.name);
      form.setValue('marketingServiceCategoryId', {
        label: oldData?.marketingServiceCategoryId?.label,
        value: oldData?.marketingServiceCategoryId?.value,
      });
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
    <div className="my-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            control={form.control}
            name="pictureUrl"
            render={({ field }) => (
              <MainImageUpload
                api={marktingService.uploadCategorySubMarkting}
                field={field as any}
                allowedFileTypes="JPG"
                hint="JPG, PNG, SVG..."
                title={'Markting dub category picture'}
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
                <FormLabel>Markting sub category name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter markting sub category name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="marketingServiceCategoryId"
            render={({ field }) => (
              <MinaSelect
                field={field as any}
                label="Select marketing service category"
                placeholder="Select marketing service category"
                isLoading={marktingCategoryloading}
                options={marktingCategoryOptions}
                withFormMessage
              />
            )}
          />

          <div className="mt-5">
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {subCategoryId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
