import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Repair } from "./entities/repair.entity"
import { RepairsService } from "./repairs.service"
import { RepairsController } from "./repairs.controller"
import { UsersModule } from "../users/users.module"

@Module({
  imports: [TypeOrmModule.forFeature([Repair]), UsersModule],
  providers: [RepairsService],
  controllers: [RepairsController],
})
export class RepairsModule {}


