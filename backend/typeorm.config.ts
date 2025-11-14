import "reflect-metadata"
import { DataSource } from "typeorm"
import { config } from "dotenv"
import { User } from "./src/users/user.entity"
import { Repair } from "./src/repairs/entities/repair.entity"
import { Sale } from "./src/sales/entities/sale.entity"
import { InventoryItem } from "./src/inventory/entities/inventory-item.entity"
import { Transaction } from "./src/transactions/entities/transaction.entity"

config()

const isProduction = process.env.NODE_ENV === "production"

export const dataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: isProduction 
    ? ["./dist/src/**/*.entity.js"]
    : [User, Repair, Sale, InventoryItem, Transaction],
  migrations: isProduction
    ? ["./dist/src/database/migrations/*.js"]
    : ["src/database/migrations/*.ts"],
})

export default dataSource


