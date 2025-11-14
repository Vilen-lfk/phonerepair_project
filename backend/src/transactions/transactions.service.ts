import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Transaction, TransactionType } from "./entities/transaction.entity"

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
  ) {}

  findAll() {
    return this.transactionRepository.find({ order: { operationDate: "DESC" } })
  }

  async getTotals() {
    const [income, expense] = await Promise.all([
      this.transactionRepository
        .createQueryBuilder("transaction")
        .select("COALESCE(SUM(transaction.amount), 0)", "total")
        .where("transaction.type = :type", { type: TransactionType.INCOME })
        .getRawOne(),
      this.transactionRepository
        .createQueryBuilder("transaction")
        .select("COALESCE(SUM(transaction.amount), 0)", "total")
        .where("transaction.type = :type", { type: TransactionType.EXPENSE })
        .getRawOne(),
    ])

    const incomeTotal = Number(income?.total ?? 0)
    const expenseTotal = Number(expense?.total ?? 0)
    return {
      income: incomeTotal,
      expense: expenseTotal,
      balance: incomeTotal - expenseTotal,
    }
  }
}


