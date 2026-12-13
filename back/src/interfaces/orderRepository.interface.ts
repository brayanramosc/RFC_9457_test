import type { Order } from "../models/order.model.ts";

export interface OrderRepository {
  findById(orderId: string): Promise<Order>;
}
