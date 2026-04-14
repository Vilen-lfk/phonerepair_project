import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger"
import { SalesService } from "./sales.service"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { RolesGuard } from "../common/guards/roles.guard"
import { Roles } from "../common/decorators/roles.decorator"
import { UserRole } from "../common/enums/user-role.enum"
import { Delete, Param } from "@nestjs/common"

@ApiTags("sales")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("sales")
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SELLER)
  @ApiQuery({ name: "sellerId", required: false })
  findAll(@Query("sellerId") sellerId?: string) {
    return this.salesService.findAll(sellerId)
  }

  @Post()
  @Roles(UserRole.ADMIN, UserRole.SELLER)
  create(@Body() dto: CreateSaleDto) {
    return this.salesService.create(dto)
  }

  @Delete(":id")
  @Roles(UserRole.ADMIN)
  remove(@Param("id") id: string) {
    return this.salesService.remove(id)
  } 
}