import { EAPI } from '@constants/endpoints';
import { IOrderById, IOrdersList } from '@servicesTypes/order.types';
import api from '..';
import { ICustomResponse } from '../api-types';

class OrdersService {
  // in order module
  public async getOrderList(params): Promise<ICustomResponse<IOrdersList[]>> {
    const { data } = await api.get(EAPI.ORDER, { params });
    return data;
  }

  public async getOrderById(orderId): Promise<ICustomResponse<IOrderById>> {
    const { data } = await api.get(`${EAPI.ORDER}/${orderId}`);
    return data;
  }

  public async changeOrderStatus(body, orderId) {
    const { data } = await api.patch(`${EAPI.ORDER}/${orderId}`, body);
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
