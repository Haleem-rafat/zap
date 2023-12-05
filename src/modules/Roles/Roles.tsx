import { useState } from 'react';
import { Button } from '@UI/index';
import { useForm } from 'react-hook-form';
import rolesService from '@services/roles.service';
import useSWR from 'swr';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IRoleList } from '@servicesTypes/role.types';
import PopOverMenuRoles from './_Components/PopOverMenuRoles';
import RoleListSkeleton from './_Components/RoleListSkeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shadecn/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function Roles() {
  const [openRolesSheet, setOpenRolesSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloading, setIsLoading] = useState(false);

  const form = useForm();

  const fetchRolesList = () => {
    return rolesService.rolesList({ page: indexPage, limit: 20 }).then(({ payload }) => payload);
  };

  const {
    data: roleDataList,
    isLoading: roleIsloading,
    mutate: roleMutate,
  } = useSWR(['roles-list', indexPage], fetchRolesList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    roleDataList,
    roleMutate,
    setIndexPage,
    roleIsloading
  );

  console.log({ roleDataList });
  console.log({ dataList });

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    console.log(values);
  };
  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Roles</h1>
        <div>
          <Button onClick={() => setOpenRolesSheet(true)}>+ Add new Roles</Button>
        </div>
      </div>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 230px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<RoleListSkeleton />}
          scrollableTarget="scrollableDiv">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name Role</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(dataList as IRoleList[]).map((role) => (
                <TableRow key={role._id}>
                  <TableCell>{role.name}</TableCell>
                  <TableCell>
                    <PopOverMenuRoles setOpenRolesSheet={setOpenRolesSheet} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {roleIsloading && <RoleListSkeleton />}
        </InfiniteScroll>
      </div>

      <Sheet open={openRolesSheet} onOpenChange={() => setOpenRolesSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new role</SheetTitle>
            <div className="relative h-[calc(100vh-100px)] pt-5">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <FormField
                    key="name"
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name of role</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter name of role" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="absolute bottom-0 w-full  ">
                    <Button type="submit" className="h-[48px]">
                      + Add
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
