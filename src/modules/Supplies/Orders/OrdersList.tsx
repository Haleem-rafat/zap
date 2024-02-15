import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { TostMessage } from '@UI/index';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import emtyState from '@assets/icons/emty-state-order.svg';
import { ROUTES } from '@constants/routes';
import ordersService from '@services/orders.service';
import { IOrdersList } from '@servicesTypes/order.types';
import { AxiosError } from 'axios';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { ImSpinner3 } from 'react-icons/im';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import { ReactSVG } from 'react-svg';
import { toast } from 'react-toastify';
import useSWR from 'swr';
import { formatEnumsText } from '@app/utils/format-enums-text';
import OrderListSkeleton from './_Components/OrderListSkeleton';
import { isStatusDisabled } from './_data/isStatusDisabled';
import { ordersStatusOptions } from './_data/ordersStatusOptions';
import { Tabs, TabsList, TabsTrigger } from '@/shadecn/components/ui/tabs';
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
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';

export default function OrdersList() {
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setstatus] = useState<string>('');
  const [indexPage, setIndexPage] = useState<number>(1);
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const search = searchParams.get('search');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const canUpdate = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.UPDATE,
  });

  const fetchList = () => {
    return ordersService
      .getOrderList({
        search: search ? search : undefined,
        page: indexPage,
        limit: 20,
        status: status ? status : undefined,
        dateFrom,
        dateTo,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: orderDataList,
    isLoading: orderloading,
    mutate: orderMutate,
  } = useSWR(['order-list', indexPage, status, search, dateFrom, dateTo], fetchList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    orderDataList,
    orderMutate,
    setIndexPage,
    orderloading
  );

  const handleOrderStatusTabsChange = (orderStatus: string) => {
    setIndexPage(1);
    setstatus(orderStatus);
  };

  const handelOrderChangeStatus = (value, id) => {
    setIsloadingValue(true);
    ordersService
      .changeOrderStatus({ status: value }, id)
      .then(() => {
        orderMutate();
        toast.success('The status has been updated successfully');
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => setIsloadingValue(false));
  };

  useEffect(() => {
    setIndexPage(1);
  }, [search, dateFrom, dateTo]);

  // useEffect(() => {
  //   orderMutate();
  // }, [search, dateFrom, dateTo]);

  return (
    <div className="relative">
      {orderloading && <ThreeDotsLoader />}
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Orders</h1>
      </div>
      <div className="flex  justify-between">
        <Tabs defaultValue="" className="tabs_order mb-5 overflow-x-scroll">
          <TabsList>
            {ordersStatusOptions?.map((orderTab) => (
              <TabsTrigger
                key={orderTab?.value}
                value={orderTab?.value}
                disabled={orderloading}
                onClick={() =>
                  handleOrderStatusTabsChange(orderTab?.value === '' ? undefined : orderTab?.value)
                }>
                {orderTab?.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div>
          <DateFilterSelect />
        </div>
      </div>

      {orderDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No orders yet</p>
          </div>
        </div>
      ) : (
        <div>
          <p className="my-4 text-sm font-medium text-placeholder">
            Total {dataList?.length}{' '}
            <span className="">
              {status === undefined || ''
                ? 'All'
                : status === 'pendingAdminConfirmation'
                ? 'Pending'
                : formatEnumsText(status)}
            </span>
          </p>
          <div
            id="scrollableDiv"
            className=" rounded-xl bg-white p-4 shadow"
            style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
            <InfiniteScroll
              dataLength={dataList?.length || 0}
              next={handleLoadMore}
              hasMore={hasMore}
              loader={<OrderListSkeleton />}
              scrollableTarget="scrollableDiv">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Generated code</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Total amount</TableHead>
                    <TableHead>Created date</TableHead>
                    <TableHead>payment Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>View details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(dataList as IOrdersList[]).map((order) => (
                    <TableRow key={order._id}>
                      <TableCell className="text-placeholder">{`#_${order?.generatedCode}`}</TableCell>
                      <TableCell>{order?.user?.name}</TableCell>
                      <TableCell>{`${order?.amountTotal} ${order?.currency}`}</TableCell>
                      <TableCell>{moment(order?.createdAt).format('DD-MM-YYYY')}</TableCell>
                      <TableCell>{order?.paymentMethod?.name?.en}</TableCell>
                      <TableCell>
                        <Select
                          disabled={!canUpdate}
                          value={order?.status}
                          onValueChange={(e) => handelOrderChangeStatus(e, order?._id)}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {ordersStatusOptions?.map((e) =>
                                e?.value === '' ? (
                                  ''
                                ) : (
                                  <SelectItem
                                    disabled={isStatusDisabled(order?.status, e.value)}
                                    key={e?.value}
                                    value={e?.value}>
                                    {isloadingValue ? (
                                      <div className="flex items-center gap-2 text-primary-Variant">
                                        <ImSpinner3 size={15} className="animate-spin " />
                                        <p>loading...</p>
                                      </div>
                                    ) : (
                                      e?.label
                                    )}
                                  </SelectItem>
                                )
                              )}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      <TableCell
                        className=" cursor-pointer"
                        onClick={() =>
                          navigate(
                            generatePath(ROUTES.SUPPLIES_ORDERS_DETAILS, { orderId: order?._id })
                          )
                        }>
                        <FaEye size={20} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </InfiniteScroll>
          </div>
        </div>
      )}
    </div>
  );
}
