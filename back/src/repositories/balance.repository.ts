import type { BalanceRepository } from "../interfaces/balanceRepository.interface.ts";

export class MockBalanceRepository implements BalanceRepository {
  getBalance(userId: number): Promise<number> {
    return Promise.resolve(2_000);
  }
}
