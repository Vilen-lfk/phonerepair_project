import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Sale } from "./entities/sale.entity"
import { SalesService } from "./sales.service"
import { SalesController } from "./sales.controller"
import { UsersModule } from "../users/users.module"

import { InventoryItem } from "../inventory/entities/inventory-item.entity"




/*
@Module({
  imports: [TypeOrmModule.forFeature([Sale]), UsersModule],
  providers: [SalesService],
  controllers: [SalesController],
})
export class SalesModule {}

@Module({
  imports: [
    TypeOrmModule.forFeature([Sale, InventoryItem]), // 👈 ВОТ ЭТО ДОБАВИТЬ
  ],
  providers: [SalesService],
  controllers: [SalesController],
})
export class SalesModule {}*/


@Module({
  imports: [
    TypeOrmModule.forFeature([Sale, InventoryItem]),
    UsersModule, // 🔥 ВОТ ЭТО КЛЮЧЕВОЕ
  ],
  providers: [SalesService],
  controllers: [SalesController],
})
export class SalesModule {}