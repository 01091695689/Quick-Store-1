export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface OrderItem {
  productId: number;
  title: string;
  price: number;
  quantity: number;
}

export interface OrderPayload {
  customer: CustomerInfo;
  items: OrderItem[];
  totalAmount: number;
}

export interface OrderResponse {
  orderId: string;
  status: string;
  message: string;
}