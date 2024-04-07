import { Button } from '@UI/index';
import rolesService from '@services/roles.service';
import { IRoleList } from '@servicesTypes/role.types';
import { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import PopOverMenuRoles from './_Components/PopOverMenuRoles';
import RoleListSkeleton from './_Components/RoleListSkeleton';
import RolesForm from './_Components/RolesForm';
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
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function Roles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openRolesSheet, setOpenRolesSheet] = useState(false);
  const [indexPage, setIndexPage] = useState<number>(1);

  const roleId = searchParams.get('roleId');

  const canCreate = usePermission({
    role: EPermissionRole.ADMIN_ROLES,
    action: EPermissionAction.CREATE,
  });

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

  useEffect(() => {
    !openRolesSheet && setSearchParams({});
  }, [openRolesSheet]);

  return (
    <div className="relative mb-20">
      {roleIsloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl">Roles</h1>
        <div>
          <Button disable={!canCreate} onClick={() => setOpenRolesSheet(true)}>
            + Add new Roles
          </Button>
        </div>
      </div>
      {roleDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm font-medium text-placeholder">
            {' '}
            Total {dataList?.length} <span className="">role</span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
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
                        <PopOverMenuRoles
                          role={role}
                          setOpenRolesSheet={setOpenRolesSheet}
                          roleMutate={roleMutate}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {roleIsloading && <RoleListSkeleton />}
            </InfiniteScroll>
          </div>
        </div>
      )}

      <Sheet open={openRolesSheet} onOpenChange={() => setOpenRolesSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{roleId ? 'Edit role' : 'Add new role'}</SheetTitle>
            <RolesForm setOpenRolesSheet={setOpenRolesSheet} roleMutate={roleMutate} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
