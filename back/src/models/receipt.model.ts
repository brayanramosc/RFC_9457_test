export class Receipt {
  private readonly orderId: string;
  private readonly total: number;

  constructor(orderId: string, total: number) {
    this.orderId = orderId;
    this.total = total;
  }
}
