import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { Button, MainImageUpload, TostMessage } from '@UI/index';

import { ICustomError, IResponsePayload } from '@app/api/api-types';

import { AxiosError } from 'axios';
import useSWR, { KeyedMutator } from 'swr';
import rolesService from '@services/roles.service';
import { IRoleList } from '@servicesTypes/role.types';

import { yupResolver } from '@hookform/resolvers/yup';
import { useSearchParams } from 'react-router-dom';
import categoryService from '@services/category.service';
import { ICategoryList } from '@servicesTypes/category.types';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Skeleton } from '@/shadecn/components/ui/skeleton';

interface IProductFormProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate: KeyedMutator<IResponsePayload<any>>;
}

export default function ProductForm({
  setOpenProductSheet,
  productMutate,
}: IProductFormProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();

  const productId = searchParams.get('productId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({});

  const handelOnSubmit = (values) => {
    setIsLoading(true);
  };

  return (
    <div className="relative h-[calc(100vh-100px)] pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          <div className="absolute bottom-10 flex w-full gap-5  ">
            <Button variant="secondary" type="button" className="h-[48px]" loading={isloading}>
              Cancel
            </Button>
            <Button type="submit" className="h-[48px]" loading={isloading}>
              Next
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
