import { EAPI } from '@constants/endpoints';
import api from '..';

class OrdersService {
  // use this in dashboard analytics
  public async getOrderTotalRevenue(params) {
    const { data } = await api.get(EAPI.ORDER_REVENUE, { params });
    return data;
  }
  // use this in dashboard analytics
  public async getOrderGrowth() {
    const { data } = await api.get(EAPI.ORDER_ANALYTICS_GROWTH);
    return data;
  }
  // use this in dashboard analytics
  public async getOrderproductVolume(params) {
    const { data } = await api.get(EAPI.ORDER_PRODUCT_VOLUME, { params });
    return data;
  }
}

export default Object.freeze(new OrdersService());
