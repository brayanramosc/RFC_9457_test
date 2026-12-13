export interface BalanceRepository {
  getBalance(userId: number): Promise<number>;
}
