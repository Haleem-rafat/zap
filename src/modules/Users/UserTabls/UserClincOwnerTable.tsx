import { MainAvatar } from '@UI/index';
import { ROUTES } from '@constants/routes';
import { IUeserClinicOwner } from '@servicesTypes/users.types';
import { FaEye } from 'react-icons/fa';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate } from 'react-router-dom';
import { formatEnumsText } from '@app/utils/format-enums-text';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import ProductsListSkeleton from '@/modules/Products/_Components/Products/ProductsListSkeleton';
import { Badge } from '@/shadecn/components/ui/badge';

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
                <TableCell>{user?.name}</TableCell>
                <TableCell>{user?.email}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{formatEnumsText(user?.userType)}</Badge>
                </TableCell>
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
