import TotalRevenueChart from './_Components/TotalRevenueChart/TotalRevenueChart';
import AnalyticsCardsSection from './_Components/AnalyticsCard/AnalyticsCardsSection';
import StockReportTable from './_Components/StockReport/StockReportTable';
import OrderVolumeTable from './_Components/orderVolumeTable/OrderVolumeTable';
import TopProductsTable from './_Components/TopProducts/TopProductsTable';
import CategoriesRevenue from './_Components/CategoriesRevenue/CategoriesRevenue';
import { Progress } from '@/shadecn/components/ui/progress';

export default function Dashboard() {
  return (
    <div className="mb-10">
      {/* Analytics card */}
      <AnalyticsCardsSection />

      <div className="mt-4 flex justify-between gap-5">
        {/* total revenue chart com. */}
        <TotalRevenueChart />

        {/* order volume table com. */}
        <OrderVolumeTable />
      </div>
      <div className="mt-4 flex justify-between gap-5">
        {/* stock report table com. */}
        <StockReportTable />

        {/* top products table com. */}
        <TopProductsTable />
      </div>
      <div className="mt-4">
        <CategoriesRevenue />
      </div>
    </div>
  );
}
