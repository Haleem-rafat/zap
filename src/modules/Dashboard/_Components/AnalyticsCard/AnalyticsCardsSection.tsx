import useSWR from 'swr';
import productService from '@services/product.service';
import dashboardProducts from '@assets/icons/dashboard-product-Icon.svg';
import dashboardorder from '@assets/icons/dashboard-order-icon.svg';
import dashboarddoctor from '@assets/icons/dashboard-doctor-icon.svg';
import dashboardclinics from '@assets/icons/dashboard-clinics-icon.svg';
import ordersService from '@services/orders.service';
import clinicsService from '@services/clinics.service';
import usersService from '@services/users.service';
import AnalyticsCards from './AnalyticsCards';
import { Skeleton } from '@/shadecn/components/ui/skeleton';

export default function AnalyticsCardsSection() {
  const {
    data: productGrowthData,
    isLoading: productGrowthloading,
    mutate: productGrowthMutate,
  } = useSWR(['get-product-growth'], () =>
    productService.getProductGrowth().then((data) => data?.payload.data)
  );
  const {
    data: orderGrowthData,
    isLoading: orderGrowthloading,
    mutate: orderGrowtMutate,
  } = useSWR(['get-order-growth'], () =>
    ordersService.getOrderGrowth().then((data) => data?.payload.data)
  );
  const {
    data: doctorGrowthData,
    isLoading: doctorGrowthloading,
    mutate: doctorGrowthMutate,
  } = useSWR(['application-site-list'], () =>
    usersService.getDoctorGrowth().then((data) => data?.payload.data)
  );
  const {
    data: clinicGrowthData,
    isLoading: clinicGrowthloading,
    mutate: clinicGrowthMutate,
  } = useSWR(['get-clinic-growth'], () =>
    clinicsService.getclinicGrowth().then((data) => data?.payload.data)
  );

  const dumidata = [
    {
      icon: dashboardProducts,
      name: 'Products',
      total: productGrowthData?.totalProducts,
      growthPercentage: productGrowthData?.growthPercentage,
      isUp: productGrowthData?.growthPercentage < 0 ? false : true,
    },
    {
      icon: dashboardorder,
      name: 'Order',
      total: orderGrowthData?.totalOrders,
      growthPercentage: orderGrowthData?.growthPercentage,
      isUp: orderGrowthData?.growthPercentage < 0 ? false : true,
    },
    {
      icon: dashboarddoctor,
      name: 'Doctor',
      total: doctorGrowthData?.totalDoctors,
      growthPercentage: orderGrowthData?.growthPercentage,
      isUp: orderGrowthData?.growthPercentage < 0 ? false : true,
    },
    {
      icon: dashboardclinics,
      name: 'Clinics',
      total: clinicGrowthData?.totalClinics,
      growthPercentage: clinicGrowthData?.growthPercentage,
      isUp: clinicGrowthData?.growthPercentage < 0 ? false : true,
    },
  ];

  if (productGrowthloading || orderGrowthloading || doctorGrowthloading || clinicGrowthloading)
    return (
      <div className="flex justify-between gap-10">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );

  return (
    <div className="flex flex-wrap justify-between gap-10">
      {dumidata?.map((e) => (
        <AnalyticsCards
          key={e?.name}
          name={e?.name}
          icon={e?.icon}
          isUp={e?.isUp}
          total={e?.growthPercentage}
          number={e?.total}
        />
      ))}
    </div>
  );
}
