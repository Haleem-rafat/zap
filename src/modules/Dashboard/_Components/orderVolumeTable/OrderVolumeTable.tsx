import useSWR from 'swr';
import { useSearchParams } from 'react-router-dom';
import ordersService from '@services/orders.service';
import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';

export default function OrderVolumeTable() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const {
    data: orderproductVolumeData,
    isLoading: orderproductVolumeloading,
    mutate: orderproductVolumeMutate,
  } = useSWR(
    ['get-Order-product-Volume', dateTo, dateFrom],
    () =>
      dateTo &&
      dateFrom &&
      ordersService.getOrderproductVolume({ dateFrom, dateTo }).then(({ payload }) => payload.data)
  );

  return (
    <div
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}
      className="max-h-[416px] flex-grow rounded-lg bg-white  p-4">
      <div className="flex items-center justify-between gap-x-32 px-2 py-4">
        <h1 className="text-2xl font-semibold text-primary">Order volume</h1>
        <div>
          <DateFilterSelect />
        </div>
      </div>
      {orderproductVolumeData?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item </TableHead>
              <TableHead>QTY </TableHead>
              <TableHead>Price </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orderproductVolumeData?.map((e) => (
              <TableCell></TableCell>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
