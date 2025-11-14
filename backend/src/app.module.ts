import { Module } from "@nestjs/common"
import { ConfigModule, ConfigService } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { AppController } from "./app.controller"
import { AppService } from "./app.service"
import { AuthModule } from "./auth/auth.module"
import { UsersModule } from "./users/users.module"
import { RepairsModule } from "./repairs/repairs.module"
import { SalesModule } from "./sales/sales.module"
import { InventoryModule } from "./inventory/inventory.module"
import { StatsModule } from "./stats/stats.module"
import { TransactionsModule } from "./transactions/transactions.module"
import { typeormConfigFactory } from "./database/typeorm.config"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeormConfigFactory,
    }),
    AuthModule,
    UsersModule,
    RepairsModule,
    SalesModule,
    InventoryModule,
    StatsModule,
    TransactionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
