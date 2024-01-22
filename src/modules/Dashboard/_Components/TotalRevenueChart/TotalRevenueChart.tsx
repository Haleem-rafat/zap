import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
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
import { ThreeDots } from 'react-loader-spinner';

export default function TotalRevenueChart() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const {
    data: TotalRevenuData,
    isLoading: TotalRevenuloading,
    mutate: TotalRevenuMutate,
  } = useSWR(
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
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02) ' }}
      className="relative max-h-[416px] w-auto flex-grow overflow-hidden rounded-lg bg-white p-4">
      <div className="flex items-center justify-between px-2 py-4">
        <h1 className="text-2xl font-semibold text-primary">Total Revenue</h1>
        <div>
          <DateFilterSelect />
        </div>
      </div>
      {TotalRevenuloading && (
        <div className="absolute z-10 h-full w-full animate-pulse bg-white/60  ">
          <div
            className=" absolute"
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}>
            <ThreeDots
              height={80}
              width={80}
              color="#5E5DEC"
              visible={true as any}
              ariaLabel="oval-loading"
            />
          </div>
        </div>
      )}

      <ResponsiveContainer height={320}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="TotalRevenue" stroke="#5E5DEC" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
