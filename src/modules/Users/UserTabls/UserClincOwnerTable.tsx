import React, { Dispatch, SetStateAction } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { MainAvatar } from '@UI/index';
import { IProductListBundle, IProductListItems } from '@servicesTypes/product.type';
import classNames from 'classnames';
import { ImSpinner3 } from 'react-icons/im';
import { FaEye } from 'react-icons/fa';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { IUeserClinicOwner } from '@servicesTypes/users.types';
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
import ProductsListSkeleton from '@/modules/Products/_Components/Products/ProductsListSkeleton';

interface IClincOwnerTableProps {
  dataList: IUeserClinicOwner[];
  handleLoadMore: () => void;
  hasMore: boolean;
  usersDataloading: boolean;
}

export default function UserClincOwnerTable({
  dataList,
  handleLoadMore,
  hasMore,
  usersDataloading,
}: IClincOwnerTableProps): JSX.Element {
  const navigate = useNavigate();

  const stateValue = [
    {
      value: 'ARCHIVE',
      label: 'Archive',
    },
    {
      value: 'UNARCHIVE',
      label: 'Active',
    },
  ];

  return (
    <div id="scrollableDiv" style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
      <InfiniteScroll
        dataLength={dataList?.length || 0}
        next={handleLoadMore}
        hasMore={hasMore}
        loader={<ProductsListSkeleton />}
        scrollableTarget="scrollableDiv">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Number of clinic</TableHead>
              <TableHead>View details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(dataList as IUeserClinicOwner[])?.map((user) => (
              <TableRow key={user?._id}>
                <TableCell>
                  {/* <a href={user?.} target="_blank" rel="noreferrer"> */}
                  <MainAvatar name={user?.name} src={''} size="lg" />
                  {/* </a> */}
                </TableCell>
                <TableCell>{user?.name}</TableCell>
                <TableCell>{user?.email}</TableCell>
                <TableCell>{user?.userType}</TableCell>
                <TableCell>{user?.clinicsCount}</TableCell>
                <TableCell
                  className="cursor-pointer"
                  onClick={() =>
                    navigate(generatePath(ROUTES.USER_DETAILS, { userId: user?._id }))
                  }>
                  <FaEye size={20} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {usersDataloading && <ProductsListSkeleton />}
      </InfiniteScroll>
    </div>
  );
}
