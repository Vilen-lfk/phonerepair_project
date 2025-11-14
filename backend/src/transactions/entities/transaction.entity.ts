import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm"
import { decimalTransformer } from "../../common/transformers/decimal.transformer"

export enum TransactionType {
  INCOME = "income",
  EXPENSE = "expense",
}

@Entity("transactions")
export class Transaction {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: "enum", enum: TransactionType })
  type: TransactionType

  @Column()
  category: string

  @Column({ type: "decimal", precision: 12, scale: 2, transformer: decimalTransformer })
  amount: number

  @Column({ name: "responsible" })
  responsible: string

  @CreateDateColumn({ name: "operation_date" })
  operationDate: Date
}


