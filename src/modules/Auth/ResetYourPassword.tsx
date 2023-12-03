import { useForm } from 'react-hook-form';

import { Button } from '@UI/index';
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
  const form = useForm();

  const passwordValue = form.watch('password');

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
    console.log(values);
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
                      name="password"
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
                      name="ConfirmPassword"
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

                  <Button type="submit" className="mt-8 h-[48px]">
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
