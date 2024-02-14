import { MainAvatar } from '@UI/index';
import { ROUTES } from '@constants/routes';
import { IUeserClinicOwner, IUeserDoctor } from '@servicesTypes/users.types';
import { FaEye } from 'react-icons/fa';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate } from 'react-router-dom';
import { formatEnumsText } from '@app/utils/format-enums-text';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { IResponsePayload } from '@app/api/api-types';
import moment from 'moment';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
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
  usersDataList: IResponsePayload<IUeserClinicOwner[] | IUeserDoctor[]>;
  dataList: IUeserClinicOwner[];
  handleLoadMore: () => void;
  hasMore: boolean;
  usersDataloading: boolean;
}

export default function UserClincOwnerTable({
  usersDataList,
  dataList,
  handleLoadMore,
  hasMore,
  usersDataloading,
}: IClincOwnerTableProps): JSX.Element {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {usersDataloading && <ThreeDotsLoader />}
      {usersDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div
          id="scrollableDiv"
          className=" rounded-xl bg-white p-4 shadow"
          style={{ height: 'calc(100vh - 350px)', overflow: 'auto' }}>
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
                  <TableHead>Joining date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Number of clinic</TableHead>
                  <TableHead>Emirate</TableHead>
                  <TableHead>View details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(dataList as IUeserClinicOwner[])?.map((user) => (
                  <TableRow key={user?._id}>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>{user?.email}</TableCell>
                    <TableCell>{moment(user?.createdAt).format('DD-MM-YYYY')}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{formatEnumsText(user?.userType)}</Badge>
                    </TableCell>
                    <TableCell>{user?.clinicsCount}</TableCell>
                    <TableCell>{user?.address?.emirate}</TableCell>
                    <TableCell
                      className="cursor-pointer"
                      onClick={() =>
                        navigate(generatePath(ROUTES.SUPPLIES_USER_DETAILS, { userId: user?._id }))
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
      )}
    </div>
  );
}
