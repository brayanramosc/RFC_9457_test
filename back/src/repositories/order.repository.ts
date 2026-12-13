import type { OrderRepository } from "../interfaces/orderRepository.interface.ts";
import { Order } from "../models/order.model.ts";

const IS_PAID: Record<string, boolean> = {
  "order-1": false,
  "order-2": false,
  "order-3": true,
};

const TOTAL: Record<string, number> = {
  "order-1": 10_000,
  "order-2": 1_000,
  "order-3": 1_000,
};

export class MockOrderRepository implements OrderRepository {
  findById(orderId: string): Promise<Order> {
    const order = new Order(orderId, IS_PAID[orderId], TOTAL[orderId]);
    return Promise.resolve(order);
  }
}
