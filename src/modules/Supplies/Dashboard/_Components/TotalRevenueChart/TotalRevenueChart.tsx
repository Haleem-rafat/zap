import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import ThreeDotsLoader from '@UI/Loaders/ThreeDotsLoader';
import ordersService from '@services/orders.service';
import { ITotalRevenu } from '@servicesTypes/order.types';
import moment from 'moment';
import { useSearchParams } from 'react-router-dom';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import useSWR from 'swr';
import classNames from 'classnames';
import { ReactSVG } from 'react-svg';
import emtyState from '@assets/icons/emty-state.svg';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function TotalRevenueChart() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const canRead = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.READ,
  });

  const { data: TotalRevenuData, isLoading: TotalRevenuloading } = useSWR(
    ['get-Order-Total-Revenue', dateTo, dateFrom],
    () =>
      dateTo &&
      dateFrom &&
      ordersService
        .getOrderTotalRevenue({ dateFrom, dateTo })
        .then(({ payload }) => payload.data as ITotalRevenu[])
  );

  const chartData = TotalRevenuData?.map((totalData) => ({
    date: moment(totalData?.date, 'DD-MM-YYYY').format('MMM DD'),
    TotalRevenue: totalData?.totalRevenue,
  }));

  return (
    <div
      className={classNames(
        'relative max-h-[416px] w-auto flex-grow overflow-hidden rounded-lg bg-white p-4',
        { hidden: !canRead }
      )}
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02) ' }}>
      <div className="flex items-center justify-between px-2 py-4">
        <h1 className="min-w-fit text-xl font-semibold text-primary sm:text-2xl">Total revenue</h1>
        <div className="flex items-center justify-center">
          <DateFilterSelect />
        </div>
      </div>
      {TotalRevenuloading && <ThreeDotsLoader />}
      {TotalRevenuData?.length === 0 ? (
        <div className="my-10 flex items-center justify-center">
          <div className="text-center">
            <ReactSVG src={emtyState} />
            <p className="pt-5">No results found</p>
          </div>
        </div>
      ) : (
        <ResponsiveContainer height={320}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="TotalRevenue" stroke="#5C60D6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
