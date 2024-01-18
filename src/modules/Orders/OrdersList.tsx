import i18n from '@app/locales/i18n';
import emtyState from '@assets/icons/emty-state.svg';
import { ROUTES } from '@constants/routes';
import ordersService from '@services/orders.service';
import { IOrdersList } from '@servicesTypes/order.types';
import { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { ImSpinner3 } from 'react-icons/im';
import InfiniteScroll from 'react-infinite-scroll-component';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import { ReactSVG } from 'react-svg';
import useSWRMutation from 'swr/mutation';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { TostMessage } from '@UI/index';
import { isStatusDisabled } from './_data/isStatusDisabled';
import { ordersStatusOptions } from './_data/ordersStatusOptions';
import OrderListSkeleton from './_Components/OrderListSkeleton';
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

  const canUpdate = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.UPDATE,
  });

  const fetchCategoryList = (_, { arg }: { arg: { status?: string; search?: string } }) => {
    return ordersService
      .getOrderList({
        search: arg?.search ? arg?.search : undefined,
        page: indexPage,
        limit: 20,
        status: arg?.status ? arg?.status : undefined,
      })
      .then(({ payload }) => payload);
  };

  const {
    data: orderDataList,
    isMutating: orderloading,
    trigger: orderMutate,
  } = useSWRMutation(['order-list', indexPage, status, search], fetchCategoryList);

  const { hasMore, handleLoadMore, dataList } = useInfiniteScroll(
    orderDataList,
    orderMutate,
    setIndexPage,
    orderloading
  );

  const handleOrderStatusTabsChange = (orderStatus: string) => {
    setstatus(orderStatus);
    orderMutate({ status: orderStatus });
  };

  const handelOrderChangeStatus = (value, id) => {
    setIsloadingValue(true);
    ordersService
      .changeOrderStatus({ status: value }, id)
      .then(() => {
        orderMutate({ search: search, status: status });
        toast.success('This order has been updated status');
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
    orderMutate({ search: search, status: status });
  }, [search]);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Orders</h1>
      </div>
      <Tabs defaultValue="" className="mb-5">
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

      {orderDataList?.data?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div id="scrollableDiv" style={{ height: 'calc(100vh - 300px)', overflow: 'auto' }}>
          <InfiniteScroll
            dataLength={dataList?.length || 0}
            next={handleLoadMore}
            hasMore={hasMore}
            loader={<OrderListSkeleton />}
            scrollableTarget="scrollableDiv">
            {orderloading ? (
              <OrderListSkeleton />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Generated code</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Total amount</TableHead>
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
                      <TableCell>{order?.paymentMethod?.name?.en}</TableCell>
                      <TableCell>
                        <Select
                          disabled={!canUpdate}
                          value={order?.status}
                          onValueChange={(e) => handelOrderChangeStatus(e, order?._id)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {ordersStatusOptions?.map((e) => (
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
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      <TableCell
                        className=" cursor-pointer"
                        onClick={() =>
                          navigate(generatePath(ROUTES.ORDERS_DETAILS, { orderId: order?._id }))
                        }>
                        <FaEye size={20} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </InfiniteScroll>
        </div>
      )}
    </div>
  );
}
