import dashboardProducts from '@assets/icons/dashboard-product-Icon.svg';
import dashboardorder from '@assets/icons/dashboard-order-icon.svg';
import dashboarddoctor from '@assets/icons/dashboard-doctor-icon.svg';
import dashboardclinics from '@assets/icons/dashboard-clinics-icon.svg';
import DashboardCard from './_Components/DashboardCard';

export default function Dashboard() {
  const dumidata = [
    { icon: dashboardProducts, name: 'Products', total: 15, number: 128, isUp: true },
    { icon: dashboardorder, name: 'Order', total: 15, number: 20, isUp: false },
    { icon: dashboarddoctor, name: 'Doctor', total: 3.5, number: 80, isUp: true },
    { icon: dashboardclinics, name: 'Clinics', total: 20, number: 100, isUp: true },
  ];

  return (
    <div>
      {/* analtics card */}
      <div className="flex flex-wrap justify-between gap-10">
        {dumidata?.map((e) => (
          <DashboardCard
            key={e?.name}
            name={e?.name}
            icon={e?.icon}
            isUp={e?.isUp}
            number={e?.number}
            total={e?.total}
          />
        ))}
      </div>
    </div>
  );
}
