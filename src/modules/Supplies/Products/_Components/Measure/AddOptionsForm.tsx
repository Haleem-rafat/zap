import { useForm } from 'react-hook-form';
import { Button, TostMessage } from '@UI/index';
import productService from '@services/product.service';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { toast } from 'react-toastify';
import i18n from '@app/locales/i18n';
import { Dispatch, SetStateAction, useState } from 'react';
import { KeyedMutator } from 'swr';
import { Input } from '@/shadecn/components/ui/input';
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/shadecn/components/ui/form';

interface IAddOptionsFormprops {
  modelKeyName: {
    label: string;
    endPoint: string;
    mutate: KeyedMutator<any>;
  };
  setOpenAddModel: Dispatch<SetStateAction<boolean>>;
}

const AddOptionsForm = ({ modelKeyName, setOpenAddModel }: IAddOptionsFormprops): JSX.Element => {
  const [isLoading, setIsloading] = useState(false);
  const lang = i18n.language as 'en' | 'ar';

  const form = useForm({});

  const formFields = [
    {
      key: 'en',
      label: 'English Name',
      type: 'text',
      placeholder: 'Enter English Name',
    },
    {
      key: 'ar',
      label: 'Arabic Name',
      type: 'text',
      placeholder: 'Enter Arabic Name',
    },
  ];
  const formField = [
    {
      key: 'name',
      label: 'English Name',
      type: 'text',
      placeholder: 'Enter English Name',
    },
  ];

  const handleOnSubmit = (values) => {
    const body =
      modelKeyName.label === 'Select protocol' ||
      modelKeyName.label === 'Select manufacturer' ||
      modelKeyName.label === 'Select recommended types'
        ? { name: values?.name }
        : { name: values };
    setIsloading(true);
    productService
      .addProductSelections(modelKeyName.endPoint, body)
      .then(() => {
        modelKeyName.mutate();
        setOpenAddModel(false);
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsloading(false);
      });
  };

  const formFieldSelect =
    modelKeyName.label === 'Select protocol' ||
    modelKeyName.label === 'Select manufacturer' ||
    modelKeyName.label === 'Select recommended types'
      ? formField
      : formFields;

  return (
    <Form {...form}>
      <h2 className="w-full pb-4 text-center text-xl font-semibold">
        Add {modelKeyName.label.split('Select')}
      </h2>
      <form onSubmit={form.handleSubmit(handleOnSubmit)} className="flex flex-col gap-4">
        {formFieldSelect.map(({ key, label, type, placeholder }: any) => (
          <FormField
            key={key}
            control={form.control}
            name={key as any}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <Input type={type} placeholder={placeholder} {...field} />
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" className="mt-5" loading={isLoading}>
          Add {modelKeyName.label.split('Select')}
        </Button>
      </form>
    </Form>
  );
};

export default AddOptionsForm;
