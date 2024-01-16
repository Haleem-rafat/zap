import TotalRevenueChart from './_Components/TotalRevenueChart/TotalRevenueChart';
import AnalyticsCardsSection from './_Components/AnalyticsCard/AnalyticsCardsSection';
import OrderVolumeTable from './_Components/orderVolumeTable/orderVolumeTable';

export default function Dashboard() {
  return (
    <div>
      {/* Analytics card */}
      <AnalyticsCardsSection />
      <div className="mt-4 flex justify-between gap-5">
        {/* TotalRevenueChart */}
        <TotalRevenueChart />
        <OrderVolumeTable />
      </div>
    </div>
  );
}
