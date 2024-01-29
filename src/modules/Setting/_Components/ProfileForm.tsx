import { useEffect, useState } from 'react';

import { Button, MainImageUpload, TostMessage } from '@UI/index';
import profileService from '@services/profile.service';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import i18n from '@app/locales/i18n';
import useSWR from 'swr';
import { IProfile } from '@servicesTypes/profile.types';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { formFields } from '../_data/ProfileData';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
export default function ProfileForm() {
  const lang = i18n.language as 'en' | 'ar';

  const { _id } = JSON.parse(localStorage.getItem('zap-user'));

  const canRead = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.READ,
  });

  const {
    data: adminInfo,
    mutate: adminMutate,
    isLoading: adminIsloading,
  } = useSWR(['admin-profile'], () =>
    canRead
      ? _id && profileService.getAdminInfo(_id).then(({ payload }) => payload?.data as IProfile)
      : undefined
  );

  const form = useForm({
    resolver: yupResolver(profileService.editAdminProfileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      profilePictureUrl: '',
    },
  });
  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const profilePicture = values?.profilePictureUrl
      ? values?.profilePictureUrl
      : adminInfo?.profilePictureUrl;

    const fullData = { ...values, profilePictureUrl: profilePicture };
    delete fullData['email'];
    profileService
      .updateAdminInfo(fullData)
      .then(() => {
        setIsLoading(false);
        adminMutate();
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          setIsLoading(false);
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally();
  };

  useEffect(() => {
    form.setValue('firstName', adminInfo?.firstName);
    form.setValue('lastName', adminInfo?.lastName);
    form.setValue('email', adminInfo?.email);
    form.setValue('profilePictureUrl', adminInfo?.profilePictureUrl);
  }, [adminInfo]);

  const [isView, setIsView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div className="relative w-full lg:w-[400px]">
      {adminIsloading && <ThreeDotsLoader />}
      <div className="w-full rounded-md bg-white p-8 shadow-sm lg:w-[400px]">
        <div className=" flex items-center justify-between">
          <h1 className="text-lg font-bold">Profile</h1>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handelOnSubmit)} className="mt-5">
            <FormField
              control={form.control}
              name="profilePictureUrl"
              render={({ field }) => (
                <MainImageUpload
                  api={profileService.uploadImage}
                  field={field as any}
                  allowedFileTypes="JPG"
                  hint="JPG, PNG, SVG..."
                  title={'Profile picture'}
                  textButton={'+ Add  photo'}
                  disabled={isView}
                />
              )}
            />
            {formFields
              .filter((field) => (!isView ? field.name !== 'email' : field))
              .map((formField) => (
                <FormField
                  key={formField.key}
                  control={form.control}
                  name={formField.name as any}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{formField.label}</FormLabel>
                      <FormControl>
                        <Input
                          className="my-2"
                          type={formField.type}
                          placeholder={formField.placeholder}
                          {...field}
                          disabled={isView ? true : false}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

            <div className="mt-4 w-full text-center">
              <Button
                disabled={isLoading}
                type={isView ? 'submit' : 'button'}
                onClick={() => setIsView(!isView)}>
                {isView ? 'Edit' : 'Submit'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
