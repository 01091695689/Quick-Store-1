import axios from 'axios';
import type { OrderPayload, OrderResponse } from '../Types/Order';

const ORDERS_API_URL = 'https://quickstore-api.eyadabdou862.workers.dev';

export const createOrder = async (payload: OrderPayload): Promise<OrderResponse> => {
  const response = await axios.post<OrderResponse>(`${ORDERS_API_URL}/orders`, payload);
  return response.data;
};