import { EOrdersStatus } from '@constants/enums';

export const ordersStatusOptions = [
  { label: 'All', value: '' },
  { label: 'Pending', value: EOrdersStatus.PENDING_ADMIN_CONFIRMATION },
  { label: 'Rejected', value: EOrdersStatus.REJECTED },
  { label: 'Confirmed', value: EOrdersStatus.CONFIRMED },
  { label: 'Processed', value: EOrdersStatus.PROCESSED },
  { label: 'Ready for shippment', value: EOrdersStatus.READY_FOR_SHIPMENT },
  { label: 'Out for delivery', value: EOrdersStatus.OUT_FOR_DELIVERY },
  { label: 'Delivered', value: EOrdersStatus.DELIVERED },
];
