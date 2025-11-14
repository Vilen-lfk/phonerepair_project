import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Repair } from "../repairs/entities/repair.entity"
import { Sale } from "../sales/entities/sale.entity"
import { InventoryItem } from "../inventory/entities/inventory-item.entity"
import { StatsService } from "./stats.service"
import { StatsController } from "./stats.controller"
import { TransactionsModule } from "../transactions/transactions.module"

@Module({
  imports: [TypeOrmModule.forFeature([Repair, Sale, InventoryItem]), TransactionsModule],
  providers: [StatsService],
  controllers: [StatsController],
})
export class StatsModule {}


