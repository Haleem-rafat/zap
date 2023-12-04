import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@UI/index';
import { formFields, permissionActions, permissions } from '../_data/AdminData';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';
import { Switch } from '@/shadecn/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';

export default function AdminsForm() {
  const [isloading, setIsLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      permissions: {
        admins: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        adminRoles: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        users: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        clinics: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        products: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        categories: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        orders: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        cities: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
        countries: {
          create: false,
          read: false,
          update: false,
          delete: false,
        },
      },
    },
  });

  const handelOnSubmit = (values) => {
    setIsLoading(true);

    console.log({ values });
  };

  const renderPermissionFields = (permission) => {
    return permissionActions.map((action) => (
      <TableCell key={action.name}>
        <FormField
          control={form.control}
          name={`permissions.${permission.name}.${action.name}` as any}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Switch checked={field.value as boolean} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
      </TableCell>
    ));
  };
  return (
    <div className=" h-[calc(100vh-140px)] overflow-y-scroll pb-10 pt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handelOnSubmit)}>
          <div className="flex flex-col gap-4">
            {formFields.map((formField) => (
              <FormField
                key={formField.key}
                control={form.control}
                name={formField.name as any}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{formField.label}</FormLabel>
                    <FormControl>
                      <Input type={formField.type} placeholder={formField.placeholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
          <div className="pt-4">
            <p>Authorization</p>
            <div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead></TableHead>
                    {permissionActions.map((action) => (
                      <TableHead key={action.name}>{action.label}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {permissions.map((permission) => (
                    <TableRow key={permission.name}>
                      <TableCell>{permission.label}</TableCell>
                      {renderPermissionFields(permission)}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="absolute bottom-0 left-0 w-full border-t bg-white px-6 py-4">
              <Button type="submit" className="h-[48px]">
                + Add
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
