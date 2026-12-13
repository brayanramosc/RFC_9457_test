import type { NextFunction, Request, Response } from "express";
import { MockOrderRepository } from "../repositories/order.repository.ts";
import { OrderService } from "../services/order.service.ts";
import { MockBalanceRepository } from "../repositories/balance.repository.ts";
import { sendResult } from "../utils/result.utils.ts";

export class OrderController {
  private readonly orderService: OrderService;

  constructor() {
    const balanceRepository = new MockBalanceRepository();
    const orderRepository = new MockOrderRepository();
    this.orderService = new OrderService(balanceRepository, orderRepository);
  }

  payOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = req.body.orderId;
      const userId = req.body.userId;
      if (!orderId || !userId) throw new Error("Invalid body");
      const response = await this.orderService.payOrder(orderId, userId);
      return sendResult(res, response);
    } catch (error) {
      next(error);
    }
  };
}
