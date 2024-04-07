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
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function AnalyticsCardsSection() {
  const canSendProductRequst = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.READ,
  });
  const canSendOrderRequst = usePermission({
    role: EPermissionRole.ORDERS,
    action: EPermissionAction.READ,
  });
  const canSendUsersRequst = usePermission({
    role: EPermissionRole.USERS,
    action: EPermissionAction.READ,
  });
  const canSendClinicsRequst = usePermission({
    role: EPermissionRole.CLINICS,
    action: EPermissionAction.READ,
  });

  const { data: productGrowthData, isLoading: productGrowthloading } = useSWR(
    ['get-product-growth'],
    () =>
      canSendProductRequst && productService.getProductGrowth().then((data) => data?.payload.data)
  );

  const { data: orderGrowthData, isLoading: orderGrowthloading } = useSWR(
    ['get-order-growth'],
    () => canSendOrderRequst && ordersService.getOrderGrowth().then((data) => data?.payload.data)
  );

  const { data: doctorGrowthData, isLoading: doctorGrowthloading } = useSWR(
    ['get-doctor-growth'],
    () => canSendUsersRequst && usersService.getDoctorGrowth().then((data) => data?.payload.data)
  );
  const { data: clinicGrowthData, isLoading: clinicGrowthloading } = useSWR(
    ['get-clinic-growth'],
    () =>
      canSendClinicsRequst && clinicsService.getclinicGrowth().then((data) => data?.payload.data)
  );

  const dumidata = [
    {
      icon: dashboardProducts,
      name: 'Products',
      total: productGrowthData?.totalProducts,
      growthPercentage: productGrowthData?.growthPercentage,
      isUp: productGrowthData?.growthPercentage < 0 ? false : true,
      canAccess: productGrowthData,
    },
    {
      icon: dashboardorder,
      name: 'Order',
      total: orderGrowthData?.totalOrders,
      growthPercentage: orderGrowthData?.growthPercentage,
      isUp: orderGrowthData?.growthPercentage < 0 ? false : true,
      canAccess: canSendOrderRequst,
    },
    {
      icon: dashboarddoctor,
      name: 'Doctor',
      total: doctorGrowthData?.totalDoctors,
      growthPercentage: orderGrowthData?.growthPercentage,
      isUp: orderGrowthData?.growthPercentage < 0 ? false : true,
      canAccess: canSendUsersRequst,
    },
    {
      icon: dashboardclinics,
      name: 'Clinics',
      total: clinicGrowthData?.totalClinics,
      growthPercentage: clinicGrowthData?.growthPercentage,
      isUp: clinicGrowthData?.growthPercentage < 0 ? false : true,
      canAccess: canSendClinicsRequst,
    },
  ];

  if (productGrowthloading || orderGrowthloading || doctorGrowthloading || clinicGrowthloading)
    return (
      <div className="flex flex-wrap gap-10 sm:flex-nowrap">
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
          canAccess={e?.canAccess}
        />
      ))}
    </div>
  );
}
