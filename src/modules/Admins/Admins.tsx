import { useSearchParams } from 'react-router-dom';
import { Button, MainAvatar, TostMessage } from '@UI/index';
import { useState } from 'react';
import useSWR from 'swr';
import adminService from '@services/admin.service';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IadminList } from '@servicesTypes/admin.types';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';

import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function Admins() {
  const [openAdminsSheet, setOpenAdminsSheet] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isLoading, setLoading] = useState(false);
  const adminId = searchParams.get('adminId');
  const lang = i18n.language as 'en' | 'ar';

  const canCreate = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.CREATE,
  });

  const canUpdate = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.UPDATE,
  });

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
  const handleAdminStatus = (status: string, id: string) => {
    setLoading(true);
    adminService
      .toggleAdminStatus(status, id)
      .then(() => {
        toast.success('This admin has been activated');
        adminMutate();
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const stateValue = [
    {
      value: 'ACTIVE',
      label: 'Active',
    },
    {
      value: 'SUSPENDED',
      label: 'Suspended',
    },
  ];

  return (
    <div className="relative">
      {adminIsloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Admins</h1>
        <div>
          <Button disable={!canCreate} onClick={() => setOpenAdminsSheet(true)}>
            + Add new Admins
          </Button>
        </div>
      </div>
      {adminDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            {' '}
            Total {dataList?.length} <span className="">admin</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={dataList?.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<AdminListSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image </TableHead>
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
                      <TableCell>
                        <a href={admin?.profilePictureUrl} target="_blank" rel="noreferrer">
                          <MainAvatar
                            name={`${admin?.firstName} ${admin?.lastName}`}
                            src={admin && admin?.profilePictureUrl}
                            size="lg"
                          />
                        </a>
                      </TableCell>
                      <TableCell>{`${admin?.firstName} ${admin?.lastName}`}</TableCell>
                      <TableCell>{admin?.email}</TableCell>
                      <TableCell>{admin?.role?.name}</TableCell>
                      <TableCell className="px-8 text-start">
                        <Select
                          disabled={!canUpdate}
                          defaultValue={admin?.status}
                          onValueChange={(e) => handleAdminStatus(e, admin?._id)}>
                          <SelectTrigger
                            className={classNames('w-[120px]', {
                              '!text-success': admin?.status === stateValue[0].value,
                              '!text-error': admin?.status === stateValue[1].value,
                            })}>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {stateValue?.map((e) => (
                                <SelectItem
                                  className={classNames({
                                    'text-success': e?.value === stateValue[0].value,
                                    'text-error': e?.value === stateValue[1].value,
                                  })}
                                  key={e?.value}
                                  value={e?.value}>
                                  {isLoading ? (
                                    <div className="flex items-center gap-2 text-primary-Variant">
                                      <ImSpinner3 size={15} className="animate-spin " />
                                      <p>loading...</p>
                                    </div>
                                  ) : (
                                    e?.label
                                  )}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <PopOverMenuAdmins
                          setOpenAdminsSheet={setOpenAdminsSheet}
                          admin={admin}
                          adminMutate={adminMutate}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {adminIsloading && <AdminListSkeleton />}
            </InfiniteScroll>
          </div>
        </div>
      )}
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
