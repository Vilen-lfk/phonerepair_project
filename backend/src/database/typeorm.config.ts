/*import { ConfigService } from "@nestjs/config"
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
})*/

/*
import "reflect-metadata"
import { DataSource } from "typeorm"
import { TypeOrmModuleOptions } from "@nestjs/typeorm"
import { config } from "dotenv"

config()

/**
 * ✅ Конфигурация для NestJS (TypeOrmModule.forRootAsync)
 
export const typeormConfigFactory = (): TypeOrmModuleOptions => ({
  type: "postgres",
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,

  autoLoadEntities: true,
  synchronize: false,
  logging: true,
})



const dataSource = new DataSource({
  type: "postgres",
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
*/

  //entities: ["dist/**/*.entity.js"],
  /*migrations: ["dist/database/migrations/*.js"],

  synchronize: false,
  logging: true,
})

export default dataSource
*/



import { TypeOrmModuleOptions } from "@nestjs/typeorm"

export const typeormConfigFactory = (): TypeOrmModuleOptions => ({
  type: "postgres",
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,

  autoLoadEntities: true,
  synchronize: false,
  logging: true,
})
