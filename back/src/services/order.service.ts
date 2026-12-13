import { ErrorTypes } from "../constants/errors.constant.ts";
import type { BalanceRepository } from "../interfaces/balanceRepository.interface.ts";
import type { OrderRepository } from "../interfaces/orderRepository.interface.ts";
import type { ProblemDetails } from "../interfaces/problemDetails.interface.ts";
import type { Order } from "../models/order.model.ts";
import { Receipt } from "../models/receipt.model.ts";
import { error, ok, type Result } from "../types/result.type.ts";

export class OrderService {
  private readonly balanceRepository: BalanceRepository;
  private readonly orderRepository: OrderRepository;

  constructor(
    balanceRepository: BalanceRepository,
    orderRepository: OrderRepository,
  ) {
    this.balanceRepository = balanceRepository;
    this.orderRepository = orderRepository;
  }

  async payOrder(
    orderId: string,
    userId: number,
  ): Promise<Result<Receipt, ProblemDetails>> {
    const balance = await this.balanceRepository.getBalance(userId);
    const order = await this.orderRepository.findById(orderId);

    const problem = this.checkOrder(order, balance);
    if (problem) return error(problem);

    const receipt = new Receipt(orderId, 1_000);
    return ok(receipt);
  }

  private checkOrder(order: Order, balance: number): ProblemDetails | null {
    if (order.isPaid) {
      return {
        type: "http://localhost:3000/api/docs-api/errors/order-already-paid",
        status: 409,
        title: "Conflict",
        detail: `Order ${order.id} has already been paid`,
        instance: "/api/orders",
        errorCode: ErrorTypes.ORDER_ALREADY_PAID,
        params: { orderId: order.id },
      };
    }
    if (order.total > balance) {
      return {
        type: "http://localhost:3000/api/docs-api/errors/insufficient-funds",
        status: 422,
        title: "Unprocesable entity",
        detail: "Available balance is lower than order total",
        instance: "/api/orders",
        errorCode: ErrorTypes.INSUFFICIENT_FUNDS,
        params: {
          balance,
          required: order.total,
        },
      };
    }

    return null;
  }
}
