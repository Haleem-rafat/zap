import { useForm } from 'react-hook-form';

import { Button, TostMessage } from '@UI/index';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '@services/auth.service';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@constants/routes';
import AuthLayout from './_Components/AuthLayout';
import PasswordHints from './_Components/PasswordHints';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

export default function ResetYourPassword() {
  const [isloading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({ resolver: yupResolver(authService.resetPasswordSchema) });
  const { state } = useLocation();

  const passwordValue = form.watch('newPassword');

  const minCharRegex = /.{8,}/;
  const upperCaseRegex = /(?=.*[A-Z])/;
  const lowerCaseRegex = /(?=.*[a-z])/;
  const specialCharRegex = /(?=.*[!@#$%^&*])/;

  // Password validation

  const passwordValidationObject = {
    minChar: {
      isValid: minCharRegex.test(passwordValue),
      message: 'At least 8 characters long',
    },
    upperCase: {
      isValid: upperCaseRegex.test(passwordValue) && lowerCaseRegex.test(passwordValue),
      message: 'Contain both uppercase and lowercase letters',
    },
    specialChar: {
      isValid: specialCharRegex.test(passwordValue),
      message: 'Number and special character',
    },
  };

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const body = {
      newPassword: values.newPassword,
      accessToken: state.accessToken?.accessToken,
    };
    authService
      .restPassword(body)
      .then((data) => {
        navigate(ROUTES.SIGNIN);
        toast.success(`password Change success`);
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
  return (
    <>
      <AuthLayout>
        <div className="auth-card w-full rounded-2xl bg-white/80 px-4 py-10 sm:w-[585px] md:px-20">
          <div className="flex flex-col items-center justify-center gap-8">
            {/* title */}
            <div className="flex flex-col gap-4 text-center text-primary">
              <p className="text-3xl font-bold">Reset your password</p>
              <p className="text-lg">Please enter your new password</p>
            </div>
            {/* form */}
            <div className="w-full">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <div className="flex flex-col gap-4">
                    <FormField
                      control={form.control}
                      name="newPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>New password</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="New password" {...field} />
                          </FormControl>
                          <FormDescription className="text-sm font-extralight">
                            <PasswordHints passwordValidationObject={passwordValidationObject} />
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm password</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="Confirm password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="mt-8 h-[48px]" loading={isloading}>
                    Reset password
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </AuthLayout>
    </>
  );
}
