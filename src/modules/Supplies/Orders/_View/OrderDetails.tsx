import { MainAvatar, TostMessage } from '@UI/index';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { ROUTES } from '@constants/routes';
import ordersService from '@services/orders.service';
import { IOrderById } from '@servicesTypes/order.types';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { ImSpinner3 } from 'react-icons/im';
import { IoArrowBackCircleOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSWR from 'swr';
import moment from 'moment';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import { isStatusDisabled } from '../_data/isStatusDisabled';
import { ordersStatusOptions } from '../_data/ordersStatusOptions';
import OrderDetailsSkeketon from '../_Components/OrderDetailsSkeketon';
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
import { Badge } from '@/shadecn/components/ui/badge';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function OrderDetails() {
  const lang = i18n.language as 'en' | 'ar';
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [isloadingValue, setIsloadingValue] = useState<boolean>(false);

  const canUpdate = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.UPDATE,
  });

  const {
    data: orderData,
    isLoading: orderIsloading,
    mutate: orderMutate,
  } = useSWR(
    ['get-order-bt-id', orderId],
    () =>
      orderId &&
      ordersService.getOrderById(orderId).then(({ payload }) => payload.data as IOrderById)
  );

  const handelOrderChangeStatus = (value, id) => {
    setIsloadingValue(true);
    ordersService
      .changeOrderStatus({ status: value }, id)
      .then(() => {
        orderMutate();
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

  if (orderIsloading) return <OrderDetailsSkeketon />;

  return (
    <div className="relative mb-20">
      {orderIsloading && <ThreeDotsLoader />}
      <div className="flex items-center justify-between ">
        <div className="flex items-center gap-4">
          <IoArrowBackCircleOutline
            className="cursor-pointer"
            onClick={() => navigate(ROUTES.SUPPLIES_ORDERS)}
            size={30}
          />
          <h1 className="py-2 text-2xl">Order details</h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center">
            <p className="text-xl font-medium text-red-950">Generated code:</p>
            <p className="px-2">{orderData?.generatedCode}</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Select
            disabled={!canUpdate}
            value={orderData?.status}
            onValueChange={(e) => handelOrderChangeStatus(e, orderData?._id)}>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {ordersStatusOptions?.map((e) =>
                  e?.value === '' ? (
                    ''
                  ) : (
                    <SelectItem
                      disabled={isStatusDisabled(orderData?.status, e.value)}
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
        </div>
      </div>

      <div className=" mt-4 h-fit w-full rounded-xl bg-white px-6 shadow-md">
        <h1 className="  pt-6 text-lg font-bold">Order info</h1>

        {/* row one */}
        <div className="flex justify-between border-b-[1px]">
          <p className="py-3  font-medium text-Grey-500">Sub total:</p>
          <p dir="ltr" className="  pt-2 font-normal">
            {`${orderData?.amountSubTotal} ${orderData?.currency}`}
          </p>
        </div>

        {/* row two */}
        <div className=" flex justify-between border-b-[1px]">
          <p className="py-3  font-medium text-Grey-500">Discount:</p>
          <p className="  py-3 pb-4  font-normal">{`${orderData?.paymentMethod?.discount} %`}</p>
        </div>

        {/* row three */}
        <div className=" flex justify-between border-b-[1px]">
          <p className="py-3  font-medium text-Grey-500">Shipping fees:</p>
          <p className="  py-3 pb-4  font-normal">
            {`${orderData?.shippingFees} ${orderData?.currency}`}
          </p>
        </div>

        {/* row foure */}
        <div className="flex justify-between border-b-[1px]">
          <p className="py-3  font-medium text-Grey-500">Total:</p>
          <p dir="ltr" className="  pt-2  font-normal   ">
            {`${orderData?.amountTotal} ${orderData?.currency}`}
          </p>
        </div>

        <div>
          <h1 className="  pt-6 text-lg font-bold">Products List</h1>
          <div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Images</TableHead>
                  <TableHead className="min-w-[100px]">Title</TableHead>
                  <TableHead className="min-w-[100px]">Product type</TableHead>
                  <TableHead className="min-w-[100px]">Quantity</TableHead>
                  <TableHead className="min-w-[100px]">Quantity in stock</TableHead>
                  <TableHead className="min-w-[100px]">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orderData?.orderedProducts?.map((orderedProduct) => (
                  <TableRow key={orderedProduct?._id}>
                    <TableCell>
                      <a href={orderedProduct?.product?.images[0]} target="_blank" rel="noreferrer">
                        <MainAvatar src={orderedProduct?.product?.images[0]} size="lg" />
                      </a>
                    </TableCell>
                    <TableCell className="min-w-[100px]">
                      {orderedProduct?.product?.title?.en}
                    </TableCell>
                    <TableCell className="min-w-[100px]">
                      <Badge variant="secondary" className="capitalize">
                        {orderedProduct?.product?.productType}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-[100px]">{orderedProduct?.quantity}</TableCell>
                    <TableCell className="min-w-[100px]">
                      {orderedProduct?.product?.quantityInStock}
                    </TableCell>
                    <TableCell className="min-w-[100px]">{`${orderedProduct?.product?.price} ${orderedProduct?.product?.currency}`}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-x-10 gap-y-5 lg:flex-row">
        <div className=" h-fit  w-full rounded-xl bg-white px-6 shadow-md">
          <h1 className="  pt-6 text-lg font-bold">User info</h1>

          {/* row one */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">Name:</p>
            <p dir="ltr" className="  pt-2  font-normal ">
              {orderData?.user.name}
            </p>
          </div>

          {/* row two */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">Email:</p>
            <p dir="ltr" className="  pt-2 font-normal ">
              {orderData?.user.email}
            </p>
          </div>

          {/* row three */}
          <div className=" flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">Phone number:</p>
            <p className="  py-3 pb-4 font-normal">{orderData?.user.phoneNumber}</p>
          </div>

          <div className=" flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">Created date:</p>
            <p className="  py-3 pb-4 font-normal">
              {moment(orderData?.createdAt).format('DD-MM-YYYY')}
            </p>
          </div>

          {/* row foure */}
          <div className=" flex justify-between">
            <p className="py-3 text-lg font-medium text-Grey-500">Payment Method:</p>
            <p className="  py-3 pb-4 text-lg font-normal">{orderData?.paymentMethod.name.en}</p>
          </div>
        </div>

        <div className=" h-fit  w-full rounded-xl bg-white px-6 shadow-md">
          <h1 className="  pt-6 text-lg font-bold">Address</h1>

          {/* row one */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">label:</p>
            <p dir="ltr" className="  pt-2 font-normal ">
              {orderData?.address.label}
            </p>
          </div>

          {/* row two */}
          <div className="flex justify-between border-b-[1px]">
            <p className="py-3 font-medium text-Grey-500">Building number:</p>
            <p dir="ltr" className="  pt-2 font-normal ">
              {orderData?.address.buildingNumber}
            </p>
          </div>

          {/* row three */}
          <div>
            <p className="py-2  font-medium text-Grey-500">Street:</p>
            <p className="   pb-4  font-normal">{orderData?.address.street}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
