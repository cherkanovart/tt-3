import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Account } from './account.model.js';
import { User } from './user.model.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async findByName(name: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { name } });
    if (!user) return null;

    return { ...user, accounts: await this.findAccounts(user.id) };
  }

  private findAccounts(userId: number): Promise<Account[]> {
    return this.prisma.$queryRaw<Account[]>`
      SELECT
        a.id,
        a.currency,
        t.balance::text AS balance,
        (t.balance - h.held)::text AS available
      FROM accounts a
      CROSS JOIN LATERAL (
        SELECT COALESCE(SUM(
          CASE WHEN account_to = a.id THEN amount ELSE 0 END -
          CASE WHEN account_from = a.id THEN amount ELSE 0 END
        ), 0)::numeric(20, 2) AS balance
        FROM transactions
        WHERE status = 'COMPLETED'
          AND (account_to = a.id OR account_from = a.id)
      ) t
      CROSS JOIN LATERAL (
        SELECT COALESCE(SUM(amount), 0)::numeric(20, 2) AS held
        FROM transactions hold
        WHERE hold.account_from = a.id
          AND hold.status = 'HELD'
          AND NOT EXISTS (
            SELECT 1
            FROM transactions child
            WHERE child.parent_id = hold.id
              AND child.status IN ('COMPLETED', 'FAILED')
          )
      ) h
      WHERE a.user_id = ${userId}
      ORDER BY a.id
    `;
  }
}
