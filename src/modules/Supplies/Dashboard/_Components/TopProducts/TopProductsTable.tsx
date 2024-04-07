import useSWR from 'swr';
import { useSearchParams } from 'react-router-dom';
import ordersService from '@services/orders.service';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';

import { ITopOrderProducts } from '@servicesTypes/order.types';
import classNames from 'classnames';
import OrderVolumeTableSleleton from '../orderVolumeTable/OrderVolumeTableSleleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function TopProductsTable() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const canRead = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.READ,
  });

  const { data: topOrderproductData, isLoading: topOrderproductloading } = useSWR(
    ['get-top-order-product', dateTo, dateFrom],
    () =>
      canRead
        ? dateTo &&
          dateFrom &&
          ordersService
            .getTopOrderproduct({ dateFrom, dateTo })
            .then(({ payload }) => payload.data as ITopOrderProducts[])
        : undefined
  );

  return (
    <div
      className={classNames('max-h-[416px] flex-grow overflow-hidden rounded-lg bg-white  p-4', {
        hidden: !canRead,
      })}
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}>
      <div className="flex items-center justify-between px-2 py-4">
        <h1 className="text-xl font-semibold text-primary sm:text-2xl">Top roducts</h1>
        <div className="flex items-center justify-center">
          <DateFilterSelect />
        </div>
      </div>
      {topOrderproductloading ? (
        <OrderVolumeTableSleleton />
      ) : topOrderproductData?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <div className="h-[316px] overflow-y-scroll">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[100px]">Name </TableHead>
                <TableHead className="min-w-[100px]">Revenue </TableHead>
                <TableHead className="min-w-[80px]">Sales </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topOrderproductData?.map((topOrderproduct) => (
                <TableRow key={topOrderproduct?._id}>
                  <TableCell className="min-w-[100px]">{topOrderproduct?.title?.en}</TableCell>
                  <TableCell className="min-w-[100px]">{`${topOrderproduct?.totalRevenue} ${topOrderproduct?.currency}`}</TableCell>
                  <TableCell>
                    <div className="min-w-[80px] rounded-lg border border-primary-Variant bg-primary-Variant/10 py-1 text-center text-primary-Variant">
                      {topOrderproduct?.totalSales}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
