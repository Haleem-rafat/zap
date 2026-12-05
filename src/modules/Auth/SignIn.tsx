import { ReactSVG } from 'react-svg';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';

import main_zap_icon from '@assets/icons/main_zap_icon.svg';

import { Button, TostMessage } from '@UI/index';
import { ROUTES } from '@constants/routes';
import authService from '@services/auth.service';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { ICustomError } from '@app/api/api-types';
import { AxiosError } from 'axios';
import { useTranslation } from 'react-i18next';
import { loginAction } from '@store/slices/auth.slice';
import { useAppDispatch } from '@hooks';
import AuthLayout from './_Components/AuthLayout';
import { DEMO_CREDENTIALS, useMocks } from '@/mocks';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';
import { Checkbox } from '@/shadecn/components/ui/checkbox';

export default function SignIn() {
  const [isloading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({
    resolver: yupResolver(authService.loginSchema),
    defaultValues: useMocks ? { ...DEMO_CREDENTIALS, rememberMe: false } : undefined,
  });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    authService
      .login(values)
      .then((data) => {
        dispatch(loginAction(data));
        toast.success(
          ` "Welcome back, ${
            data.firstName + data.lastName
          } You have successfully signed in to the admin dashboard." `
        );
        navigate(ROUTES.SUPPLIES_DASHBOARD);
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
            {/* logo */}
            <ReactSVG src={main_zap_icon} />
            {/* title */}
            <div className="flex flex-col gap-4 text-center text-primary">
              <p className="text-3xl">Welcome to ZAP ✨</p>
              <p className="text-lg">Kindly fill in your details to sign in to your dashboard</p>
              {useMocks && (
                <p className="rounded-lg bg-primary-Variant/10 px-4 py-2 text-sm text-primary-Variant">
                  Demo mode: the dashboard runs on sample data, just press <b>Sign in</b>.
                </p>
              )}
            </div>
            {/* form */}
            <div className="w-full">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <div className="flex flex-col gap-4">
                    {authService.loginFormFields.map((loginFormField) => (
                      <FormField
                        key={loginFormField.name}
                        control={form.control}
                        name={loginFormField.name as 'email' | 'password'}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{loginFormField.title}</FormLabel>
                            <FormControl>
                              <Input
                                type={loginFormField.type}
                                placeholder={loginFormField.placeholder}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between pb-8 pt-4">
                    <FormField
                      control={form.control}
                      name="rememberMe"
                      render={({ field }) => (
                        <FormItem className="flex items-center">
                          <div className="flex flex-row items-center space-x-3 space-y-0 ">
                            <FormControl>
                              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <div className="flex">
                              <FormLabel className="text-sm font-medium">Remember me</FormLabel>
                            </div>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <button
                      onClick={() => navigate(ROUTES.FORGOTPASSWORD)}
                      type="button"
                      className=" text-sm font-medium text-primary-Variant">
                      Forgot Password?
                    </button>
                  </div>
                  <Button type="submit" className="h-[48px]" loading={isloading}>
                    Sign in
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
