import { useSearchParams } from 'react-router-dom';
import { Button } from '@UI/index';
import { useState } from 'react';
import useSWR from 'swr';
import adminService from '@services/admin.service';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IadminList } from '@servicesTypes/admin.types';
import AdminsForm from './_Components/AdminsForm';
import PopOverMenuAdmins from './_Components/PopOverMenuAdmins';
import AdminListSkeleton from './_Components/AdminListSkeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function Admins() {
  const [openAdminsSheet, setOpenAdminsSheet] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const adminId = searchParams.get('adminId');

  const fetchAdminList = () => {
    return adminService.adminList({ page: indexPage, limit: 20 }).then(({ payload }) => payload);
  };

  const {
    data: adminDataList,
    isLoading: adminIsloading,
    mutate: adminMutate,
  } = useSWR(['admin-list', indexPage], fetchAdminList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    adminDataList,
    adminMutate,
    setIndexPage,
    adminIsloading
  );

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Admins</h1>
        <div>
          <Button onClick={() => setOpenAdminsSheet(true)}>+ Add new Admins</Button>
        </div>
      </div>
      <div id="scrollableDiv" style={{ height: 'calc(100vh - 230px)', overflow: 'auto' }}>
        <InfiniteScroll
          dataLength={dataList?.length || 0}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<AdminListSkeleton />}
          scrollableTarget="scrollableDiv">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name </TableHead>
                <TableHead>Email </TableHead>
                <TableHead>Role </TableHead>
                <TableHead>State </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(dataList as IadminList[]).map((admin) => (
                <TableRow key={admin?._id}>
                  <TableCell>{`${admin?.firstName} ${admin?.lastName}`}</TableCell>
                  <TableCell>{admin?.email}</TableCell>
                  <TableCell>{admin?.role?.name}</TableCell>
                  <TableCell>{admin?.status}</TableCell>
                  <TableCell>
                    <PopOverMenuAdmins setOpenAdminsSheet={setOpenAdminsSheet} admin={admin} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {adminIsloading && <AdminListSkeleton />}
        </InfiniteScroll>
      </div>
      <Sheet
        open={openAdminsSheet}
        onOpenChange={() => {
          setOpenAdminsSheet(false);
          setSearchParams({});
        }}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{adminId ? 'Edit Admin' : 'Add new Admin'}</SheetTitle>
            <AdminsForm adminMutate={adminMutate} setOpenAdminsSheet={setOpenAdminsSheet} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
