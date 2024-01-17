import { EOrdersStatus } from '@constants/enums';

export const isStatusDisabled = (currentStatus, optionValue) => {
  switch (currentStatus) {
    case EOrdersStatus.PENDING_ADMIN_CONFIRMATION:
      // Enable only 'rejected' and 'confirmed' options for PENDING_ADMIN_CONFIRMATION
      return !(optionValue === EOrdersStatus.REJECTED || optionValue === EOrdersStatus.CONFIRMED);
    case EOrdersStatus.REJECTED:
      // Disable all options when the status is REJECTED
      return true;
    case EOrdersStatus.CONFIRMED:
      // Enable only 'processed' option when the status is CONFIRMED
      return optionValue !== EOrdersStatus.PROCESSED;
    case EOrdersStatus.PROCESSED:
      // Enable only 'readyForShippment' option when the status is PROCESSED
      return optionValue !== EOrdersStatus.READY_FOR_SHIPPMENT;
    case EOrdersStatus.READY_FOR_SHIPPMENT:
      // Enable only 'outForDelivery' option when the status is READY_FOR_SHIPPMENT
      return optionValue !== EOrdersStatus.OUT_FOR_DELIVERY;
    case EOrdersStatus.OUT_FOR_DELIVERY:
      // Enable only 'delivered' option when the status is OUT_FOR_DELIVERY
      return optionValue !== EOrdersStatus.DELIVERED;
    case EOrdersStatus.DELIVERED:
      // Disable all options when the status is DELIVERED
      return true;
    // Add more cases for other order statuses
    default:
      return false;
  }
};
