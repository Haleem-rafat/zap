import { MainAvatar, MainImageUpload, TostMessage } from '@UI/index';
import { yupResolver } from '@hookform/resolvers/yup';
import profileService from '@services/profile.service';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useSWR from 'swr';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { formFields } from './_data/ProfileData';
import ProfileSkeleton from './_Components/ProfileSkeleton';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';
import { Button } from '@/shadecn/components/ui/button';

const Profile = () => {
  const [isView, setIsView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<null | File>(null);
  const [imageUrl, setImageUrl] = useState('');
  const lang = i18n.language as 'en' | 'ar';

  const fetchAdminInfo = () => {
    const { _id } = JSON.parse(localStorage.getItem('zap-user'));
    return profileService.getAdminInfo(_id).then(({ payload }) => payload);
  };

  const {
    data: adminInfo,
    isLoading: adminIsloading,
    mutate: adminMutate,
  } = useSWR(['admin-profile'], fetchAdminInfo);
  const form = useForm({
    resolver: yupResolver(profileService.editAdminProfileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      profilePictureUrl: '',
    },
  });
  const handleAddPicture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoading(true);

    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      const selectedFile = target.files[0];
      setSelectedImage(selectedFile as File);
      const cloudUrl = await profileService.uploadImage(selectedFile);
      setImageUrl(cloudUrl);
      setIsLoading(false);
    }
  };

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const profilePicture = imageUrl ? imageUrl : adminInfo.data.profilePictureUrl;

    const fullData = { ...values, profilePictureUrl: profilePicture };
    delete fullData['email'];
    profileService
      .updateAdminInfo(fullData)
      .then(() => setIsLoading(false))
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
    form.setValue('firstName', adminInfo?.data.firstName);
    form.setValue('lastName', adminInfo?.data.lastName);
    form.setValue('email', adminInfo?.data.email);
    form.setValue('profilePictureUrl', adminInfo?.data.profilePictureUrl);
  }, [adminInfo]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-start ">
      {!adminInfo ? (
        <ProfileSkeleton />
      ) : (
        <div className="w-[40rem] ">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handelOnSubmit)} className="mt-5">
              {/* <div className="flex w-full justify-center "> */}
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
              {/* </div> */}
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
                  onClick={() => setIsView(!isView)}
                  className="">
                  {isView ? 'Edit' : 'Submit'}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      )}
    </div>
  );
};

export default Profile;
