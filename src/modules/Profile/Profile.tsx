import { MainAvatar } from '@UI/index';
import { yupResolver } from '@hookform/resolvers/yup';
import profileService from '@services/profile.service';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useSWR from 'swr';
import { AiOutlineMinus } from 'react-icons/ai';
import { formFields } from './_data/ProfileData';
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
  const [selectedImage, setSelectedImage] = useState<null | File>(null);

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
      profilePicture: '',
      email: '',
    },
  });
  const handleAddPicture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      const selectedFile = target.files[0];
      setSelectedImage(selectedFile as File);
    }
  };

  useEffect(() => {
    form.setValue('firstName', adminInfo?.data.firstName);
    form.setValue('lastName', adminInfo?.data.lastName);
    form.setValue('email', adminInfo?.data.email);
  }, [adminInfo]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-start ">
      <div className="relative">
        {selectedImage ? (
          <div className="relative">
            <img
              alt="not found"
              className="h-[4rem] w-[4rem] rounded-full md:h-[8rem] md:w-[8rem] "
              src={URL.createObjectURL(selectedImage)}
            />
            <div
              onClick={() => setSelectedImage(null)}
              className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#9F1F5F]">
              <AiOutlineMinus color="white" className="font-extrabold" />
            </div>
          </div>
        ) : (
          <div className="relative">
            <MainAvatar
              name={`${adminInfo?.data?.firstName} ${adminInfo?.data?.lastName}`}
              src=""
              className=""
              size="4xl"
            />
            {!isView && (
              <div
                onClick={() => setSelectedImage(null)}
                className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#9F1F5F]">
                <span className="text-3xl text-white">+</span>
                <input
                  type="file"
                  name="myImage"
                  className="absolute opacity-0"
                  onChange={(e) => handleAddPicture(e)}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <div className="w-[40rem] ">
        <Form {...form}>
          <form className="mt-5">
            {formFields
              .filter((field) => field.name !== 'email')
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
            {isView ? (
              <FormField
                key={formFields[2].key}
                control={form.control}
                name={formFields[2].name as any}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{formFields[2].label}</FormLabel>
                    <FormControl>
                      <Input
                        className="my-2"
                        type={formFields[2].type}
                        placeholder={formFields[2].placeholder}
                        {...field}
                        disabled={isView ? true : false}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}

            <div className="w-full text-center">
              <Button
                type="button"
                onClick={() => setIsView(!isView)}
                className="mt-5 min-w-[5rem] text-center">
                {isView ? 'Edit' : 'Save'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Profile;
