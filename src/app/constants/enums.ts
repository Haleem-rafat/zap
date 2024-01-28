export enum EDateRanges {
  LAST_7_DAYS = 'last_7_Days',
  LAST_30_DAYS = 'last_30_Days',
  LAST_90_DAYS = 'last_90_Days',
  LAST_365_DAYS = 'last_365_Days',
  LIFETIME = 'life_time',
  LAST_YEAR = 'last_Year',
  CUSTOM = 'CUSTOM',
}
export enum EOrdersStatus {
  ALL = '',

  PENDING_ADMIN_CONFIRMATION = 'pendingAdminConfirmation', //rejected or  confirmed

  REJECTED = 'rejected', // no actions

  CONFIRMED = 'confirmed', // processed

  PROCESSED = 'processed', // ready_for_shippment

  READY_FOR_SHIPMENT = 'readyForShipment', // out_for_delivery

  OUT_FOR_DELIVERY = 'outForDelivery', // delivered

  DELIVERED = 'delivered', // no actions
}
