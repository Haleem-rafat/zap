import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import adminService from '@services/admin.service';
import rolesService from '@services/roles.service';
import { IAdminPermissions, IadminList } from '@servicesTypes/admin.types';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import { IRoleList } from '@servicesTypes/role.types';

import { AxiosError } from 'axios';
import useSWR, { KeyedMutator } from 'swr';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Button, MinaSelect, TostMessage } from '@UI/index';
import { formatText } from '@app/utils/format-text';
import { PermissionCategory, formFields, permissions } from '../_data/AdminData';
import AdminFormSkeleton from './AdminFormSkeleton';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Switch } from '@/shadecn/components/ui/switch';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';

interface IAdminsFormProps {
  setOpenAdminsSheet: Dispatch<SetStateAction<boolean>>;
  adminMutate: KeyedMutator<IResponsePayload<IadminList[]>>;
}
export interface IAdmin {
  email: string;
  firstName: string;
  lastName: string;
  permissions: IAdminPermissions;
  role: IRoleList;
  status: string;
  _id: string;
}

export default function AdminsForm({ setOpenAdminsSheet, adminMutate }: IAdminsFormProps) {
  const [isloading, setIsLoading] = useState(false);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const { i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const lang = i18n.language as 'en' | 'ar';
  const { data: roleDataList, isLoading: roleIsloading } = useSWR(['roles-list'], () =>
    rolesService.rolesList({ page: 1, limit: 20 }).then((data) => data?.payload.data as IRoleList[])
  );

  const roleOptions =
    roleDataList &&
    roleDataList?.map((role) => ({
      label: role?.name,
      value: role?._id,
    }));
  const adminId = searchParams.get('adminId');
  const { data: adminData, isLoading: adminIsloading } = useSWR(
    ['get-admin-byId', adminId],
    () =>
      adminId && adminService.getAdminById(adminId).then(({ payload }) => payload.data as IAdmin)
  );

  const adminShcima = adminId ? adminService.edditAdminSchema : adminService.addAdminSchema;

  const form = useForm({
    resolver: yupResolver(adminShcima),
    defaultValues: {
      roleId: '',
      firstName: '',
      lastName: '',
      email: '',
      permissions: getDefaultPermissions(false),
    },
  });

  const allFieldValues = form.watch();
  const hasData = Object.values(allFieldValues).some((value) => !!value);
  console.log({ hasData });

  function getDefaultPermissions(isSelectAll: boolean) {
    const defaultPermissions = {};
    permissions?.forEach((permission) => {
      defaultPermissions[permission.name] = {};
      permission.actions.forEach((action) => {
        // Set default value to false for all actions
        defaultPermissions[permission.name][action] = isSelectAll;
      });
    });

    return defaultPermissions;
  }

  const actions = permissions.flatMap((permission) => permission.actions);

  const setTrueValues = Object.fromEntries(actions.map((action) => [action, true]));
  const setFalseValues = Object.fromEntries(actions.map((action) => [action, false]));
  const handleSelectRow = (field) => {
    const fieldName = field?.name?.split('.')[1];
    let permissionsValue = form?.getValues('permissions');

    // Set the new values for the selected category
    permissionsValue = {
      ...permissionsValue,
      [fieldName]: field.value ? setFalseValues : setTrueValues,
    };

    // Filter the permissionsValue to include only the actions present in your permissions data
    const filteredPermissionsValue = {};
    permissions?.forEach((permission) => {
      filteredPermissionsValue[permission?.name] = {};
      permission?.actions?.forEach((action) => {
        // Check if permissionsValue[permission?.name] is defined before accessing its properties
        if (permissionsValue[permission?.name]) {
          filteredPermissionsValue[permission?.name][action] =
            permissionsValue[permission?.name][action];
        }
      });
    });

    form.setValue('permissions', filteredPermissionsValue);
  };

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    const { permissions, ...otherValues } = values;
    const filteredPermissions = { ...permissions };

    Object.keys(filteredPermissions).forEach((nestedObject) => {
      delete filteredPermissions[nestedObject]['selectRow'];
    });

    const fullData = {
      ...otherValues,
      permissions: filteredPermissions,
      roleId: otherValues?.roleId?.value,
    };

    adminService;
    const api = adminId
      ? adminService.editAdmin(adminId, fullData)
      : adminService.addNewAdmin(fullData);
    api
      .then(() => {
        setOpenAdminsSheet(false);
        adminMutate();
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
  const toggleSelect = () => {
    setIsSelectAll(!isSelectAll);
    form.setValue('permissions', getDefaultPermissions(!isSelectAll));
  };

  useEffect(() => {
    form.setValue('firstName', adminData?.firstName);
    form.setValue('lastName', adminData?.lastName);
    form.setValue('roleId', { label: adminData?.role?.name, value: adminData?.role?._id });
    form.setValue('email', adminData?.email);
    form.setValue('permissions', adminData?.permissions);

    const updatedPermissions = { ...adminData?.permissions };
    Object.keys(updatedPermissions).forEach((permission) => {
      const isAllTrue = Object.values(updatedPermissions[permission]).every(
        (value) => value === true
      );
      form.setValue(`permissions.${permission}.selectRow` as any, isAllTrue);
    });
  }, [adminData]);

  useEffect(() => {
    form.reset();
  }, []);

  const renderPermissionFields = (permission: PermissionCategory) => {
    const orderedActions = ['create', 'read', 'update', 'delete', 'selectRow'];

    return (
      <>
        {orderedActions.map((action) => (
          <TableCell key={action}>
            {permission.actions.includes(action as any) && (
              <FormField
                control={form.control}
                name={`permissions.${permission.name}.${action}` as any}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Switch
                        checked={field.value as boolean}
                        onCheckedChange={field.onChange}
                        onClick={() => {
                          action === 'selectRow' && handleSelectRow(field);
                        }}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            )}
          </TableCell>
        ))}
      </>
    );
  };

  if (adminIsloading) return <AdminFormSkeleton />;

  return (
    <div className="no-scrollbar h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-10 pt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handelOnSubmit)}>
          <div className="flex flex-col gap-4">
            {formFields
              .filter((filed) => (adminId ? filed.name !== 'password' : filed))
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
                          type={formField.type}
                          placeholder={formField.placeholder}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            <FormField
              control={form.control}
              name="roleId"
              render={({ field }) => (
                <MinaSelect
                  field={field as any}
                  label="Select role"
                  placeholder="Select role"
                  options={roleOptions}
                  isLoading={roleIsloading}
                  withFormMessage
                />
              )}
            />
          </div>
          <div className="pt-4">
            <p>Permission and authorization </p>
            <div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead
                      onClick={toggleSelect}
                      className={`capitalize ${
                        isSelectAll ? 'text-red-500' : 'text-green-600'
                      } cursor-pointer`}>
                      {isSelectAll ? 'Deselect all' : 'Select All'}
                    </TableHead>

                    {permissions[0].actions.map((action) => (
                      <TableHead className="capitalize" key={action}>
                        {formatText(action)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {permissions.map((permission) => (
                    <TableRow key={permission.name}>
                      <TableCell>{formatText(permission.name)}</TableCell>
                      {renderPermissionFields(permission)}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="absolute bottom-0 left-0 w-full border-t bg-white px-6 py-4">
              <Button type="submit" className="h-[48px]" loading={isloading}>
                {adminId ? 'Edit' : '+ Add'}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
