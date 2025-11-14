import { ConfigService } from "@nestjs/config"
import { TypeOrmModuleOptions } from "@nestjs/typeorm"
import { User } from "../users/user.entity"
import { Repair } from "../repairs/entities/repair.entity"
import { Sale } from "../sales/entities/sale.entity"
import { InventoryItem } from "../inventory/entities/inventory-item.entity"
import { Transaction } from "../transactions/entities/transaction.entity"

export const typeormConfigFactory = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: "postgres",
  url: configService.get<string>("DATABASE_URL"),
  autoLoadEntities: false,
  synchronize: false,
  entities: [User, Repair, Sale, InventoryItem, Transaction],
  migrations: ["dist/database/migrations/*.js"],
  ssl: configService.get<string>("DB_SSL") === "true" ? { rejectUnauthorized: false } : false,
})


