export class Order {
  id: string;
  isPaid: boolean;
  total: number;

  constructor(id: string, isPaid: boolean, total: number) {
    this.id = id;
    this.isPaid = isPaid;
    this.total = total;
  }
}
