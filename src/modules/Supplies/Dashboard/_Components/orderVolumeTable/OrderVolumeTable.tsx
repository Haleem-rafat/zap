import useSWR from 'swr';
import { useSearchParams } from 'react-router-dom';
import ordersService from '@services/orders.service';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';

import { IOrderVolume } from '@servicesTypes/order.types';
import { MainAvatar } from '@UI/index';
import { truncateString } from '@app/utils/truncateString';
import classNames from 'classnames';
import OrderVolumeTableSleleton from './OrderVolumeTableSleleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Skeleton } from '@/shadecn/components/ui/skeleton';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function OrderVolumeTable() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const canRead = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.READ,
  });

  const { data: orderproductVolumeData, isLoading: orderproductVolumeloading } = useSWR(
    ['get-Order-product-Volume', dateTo, dateFrom],
    () =>
      canRead
        ? dateTo &&
          dateFrom &&
          ordersService
            .getOrderproductVolume({ dateFrom, dateTo })
            .then(({ payload }) => payload.data as IOrderVolume[])
        : undefined
  );

  return (
    <div
      className={classNames(' max-h-[416px] flex-grow overflow-hidden rounded-lg bg-white  p-4', {
        hidden: !canRead,
      })}
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}>
      <div className="flex items-center !justify-between px-2 py-4">
        <h1 className="min-w-fit text-xl font-semibold text-primary sm:text-2xl">Order volume</h1>
        <div className="flex items-center">
          <DateFilterSelect />
        </div>
      </div>
      {orderproductVolumeloading ? (
        <OrderVolumeTableSleleton />
      ) : orderproductVolumeData?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div className="h-[310px] overflow-y-scroll">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item </TableHead>
                <TableHead>QTY </TableHead>
                <TableHead>Price </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {orderproductVolumeData?.map((orderVolume) => (
                <TableRow key={orderVolume?._id}>
                  <TableCell>
                    {orderproductVolumeloading ? (
                      <Skeleton className="h-10" />
                    ) : (
                      <div className="flex items-center gap-2">
                        <a
                          href={orderVolume && orderVolume?.images[0]}
                          target="_blank"
                          rel="noreferrer">
                          <MainAvatar
                            name={orderVolume?.title.en}
                            src={orderVolume && orderVolume?.images[0]}
                            size="lg"
                          />
                        </a>
                        <div>
                          <p>{truncateString(orderVolume?.title?.en, 10)}</p>
                          <p className="text-placeholder">{truncateString(orderVolume?._id, 5)}</p>
                        </div>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>x{orderVolume?.totalSales}</TableCell>
                  <TableCell>{`${orderVolume?.price} ${orderVolume?.currency}`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
