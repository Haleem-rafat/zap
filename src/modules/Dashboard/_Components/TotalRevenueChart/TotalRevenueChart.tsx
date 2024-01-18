import DateFilterSelect from '@UI/DateFilter/DateFilterSelect';
import ordersService from '@services/orders.service';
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

const data = [
  {
    name: 'Page A',
    pv: 2400,
  },
  {
    name: 'Page B',
    pv: 1398,
  },
  {
    name: 'Page C',
    pv: 9800,
  },
  {
    name: 'Page D',
    pv: 3908,
  },
  {
    name: 'Page E',
    pv: 4800,
  },
  {
    name: 'Page F',
    pv: 3800,
  },
  {
    name: 'Page G',
    pv: 4300,
  },
];

export default function TotalRevenueChart() {
  const [searchParams] = useSearchParams();
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  const {
    data: TotalRevenuData,
    isLoading: TotalRevenuloading,
    mutate: TotalRevenuMutate,
  } = useSWR(['get-Order-Total-Revenue', dateTo, dateFrom], () => {
    dateTo &&
      dateFrom &&
      ordersService.getOrderTotalRevenue({ dateFrom, dateTo }).then(({ payload }) => payload.data);
  });

  console.log({ dateTo, dateFrom });
  console.log({ TotalRevenuData });

  return (
    <div
      style={{ boxShadow: '0px 1.915px 16.759px 0px rgba(165, 165, 165, 0.02)' }}
      className="max-h-[416px] w-auto flex-grow rounded-lg bg-white  p-4">
      <div className="flex items-center justify-between px-2 py-4">
        <h1 className="text-2xl font-semibold text-primary"> Total Revenue</h1>
        <div>
          <DateFilterSelect />
        </div>
      </div>

      <ResponsiveContainer height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="pv" stroke="#5E5DEC" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
