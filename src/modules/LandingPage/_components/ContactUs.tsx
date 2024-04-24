import { useState } from 'react';
import { FaXTwitter } from 'react-icons/fa6';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { ReactSVG } from 'react-svg';
import { useForm } from 'react-hook-form';

import PhoneCall from '@assets/icons/PhoneCall.svg';
import EnvelopeSimple from '@assets/icons/EnvelopeSimple.svg';

import { Button } from '@UI/index';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

export default function ContactUs() {
  const [isloading, setIsLoading] = useState(false);

  // { resolver: yupResolver(authService.loginSchema)}
  const form = useForm();
  const handelOnSubmit = (values) => {
    console.log(values);
  };

  return (
    <div
      id="contact us"
      className="mx-auto mb-8 max-w-[1280px] rounded-2xl bg-[#FCFCFF] px-8 py-[60px] sm:px-[55px] md:mb-14">
      <div className="rounded-[20px] border bg-white p-5 sm:p-[60px]">
        <div>
          <h1 style={{ fontFamily: 'Poppins' }} className="text-[38px] font-bold">
            Let’s get in touch!
          </h1>
          <p className="pt-1">
            Our team is here to help. Contact us for quick and friendly support.
          </p>
        </div>
        {/* contact */}
        <div className="mt-10 flex flex-wrap items-center justify-between sm:mt-20 md:flex-nowrap">
          <div className="flex h-full w-full flex-col justify-between">
            <div className="flex flex-grow gap-4">
              <ReactSVG src={PhoneCall} />
              <div>+96004999000</div>
            </div>
            <div className="flex flex-shrink gap-4 pt-5">
              <ReactSVG src={EnvelopeSimple} />
              <div> Name23@gmail.com</div>
            </div>

            <div className="mt-16">
              <h1 className="text-lg font-bold">Contact us</h1>
              <div className="flex items-center gap-4 pt-4 text-[#10002E]">
                <FaFacebookF size={24} />
                <FaInstagram size={24} />
                <FaXTwitter size={24} />
                <FaYoutube size={24} />
              </div>
            </div>
          </div>

          {/* form */}
          <div className="w-full">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                <div className="flex flex-col gap-4">
                  <FormField
                    key="Name"
                    control={form.control}
                    name="Name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    key="Email"
                    control={form.control}
                    name="Email"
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
                </div>
                <div className="justify-star mt-5 flex w-[128px]">
                  <Button type="submit" className="h-[48px]" loading={isloading}>
                    Submit
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
