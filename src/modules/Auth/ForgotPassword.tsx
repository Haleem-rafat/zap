import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button } from '@UI/index';
import { ROUTES } from '@constants/routes';
import { yupResolver } from '@hookform/resolvers/yup';
import authService from '@services/auth.service';
import { useState } from 'react';
import AuthLayout from './_Components/AuthLayout';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const form = useForm({ resolver: yupResolver(authService.forgotPasswordSchema) });
  const [isloading, setIsLoading] = useState(false);

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    authService
      .forgetPassword(values)
      .then((data) => {
        console.log(data);
      })
      .catch((err) => {
        console.log(err);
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
              <h1 className="text-3xl font-bold">Forgot password?</h1>
              <p className="text-lg ">
                Don’t worry ! It happens. Please enter your email and we will send reset link .
              </p>
            </div>
            {/* form */}
            <div className="w-full">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="email12@gmail.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="mt-8 h-[48px]" loading={isloading}>
                    Send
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
