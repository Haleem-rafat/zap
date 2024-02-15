import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { Button, TostMessage } from '@UI/index';

import { ICustomError, IResponsePayload } from '@app/api/api-types';

import { AxiosError } from 'axios';
import useSWR, { KeyedMutator } from 'swr';
import rolesService from '@services/roles.service';
import { IRoleList } from '@servicesTypes/role.types';

import { yupResolver } from '@hookform/resolvers/yup';
import { useSearchParams } from 'react-router-dom';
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

interface IRolesFormProps {
  setOpenRolesSheet: Dispatch<SetStateAction<boolean>>;
  roleMutate: KeyedMutator<IResponsePayload<IRoleList[]>>;
}

export default function RolesForm({ setOpenRolesSheet, roleMutate }: IRolesFormProps): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();

  const roleId = searchParams.get('roleId');
  const [isloading, setIsLoading] = useState(false);

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const { data: roleByIdData, isLoading: roleIsLoading } = useSWR(
    ['roles-by-id', roleId],
    () => roleId && rolesService.roleById(roleId).then(({ payload }) => payload?.data as IRoleList)
  );

  const form = useForm({ resolver: yupResolver(rolesService.addNewRolesSchema) });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const api = roleId ? rolesService.editRoles(roleId, values) : rolesService.addNewRoles(values);
    api
      .then(() => {
        setOpenRolesSheet(false);
        setSearchParams({});
        roleMutate();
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
    if (roleId) form.setValue('name', roleByIdData?.name);
  }, [roleByIdData]);

  if (roleIsLoading)
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-full " />
        <Skeleton className="h-5 w-full " />
        <Skeleton className="h-5 w-full " />
      </div>
    );

  return (
    <div className="relative h-[calc(100vh-100px)] pt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handelOnSubmit)}>
          <FormField
            key="name"
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name of role</FormLabel>
                <FormControl>
                  <Input placeholder="Enter name of role" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="absolute bottom-0 w-full  ">
            <Button type="submit" className="h-[48px]" loading={isloading}>
              {roleId ? 'Update' : '+ Add'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
