import { EAPI } from '@constants/endpoints';
import api from '..';
import { ICustomResponse } from '../api-types';

class OrdersService {
  // in order module
  public async getOrderList(params) {
    const { data } = await api.get(EAPI.ORDER, { params });
    return data;
  }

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
  public async getOrderproductVolume(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.ORDER_PRODUCT_VOLUME, { params });
    return data;
  }

  // use this in dashboard analytics
  public async getTopOrderproduct(params): Promise<ICustomResponse<any>> {
    const { data } = await api.get(EAPI.TOP_ORDER_PRODUCT, { params });
    return data;
  }
}

export default Object.freeze(new OrdersService());
