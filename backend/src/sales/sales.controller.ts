/*import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger"
import { SalesService } from "./sales.service"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"


@ApiTags("sales")
@Controller("sales")
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get()
  @ApiQuery({ name: "sellerId", required: false })
  findAll(@Query("sellerId") sellerId?: string) {
    return this.salesService.findAll(sellerId)
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateSaleDto) {
    return this.salesService.create(dto)
  }
}







import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger"
import { SalesService } from "./sales.service"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"

@ApiTags("sales")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("sales")
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get()
  @ApiQuery({ name: "sellerId", required: false })
  findAll(@Query("sellerId") sellerId?: string) {
    return this.salesService.findAll(sellerId)
  }

  @Post()
  create(@Body() dto: CreateSaleDto) {
    return this.salesService.create(dto)
  }
}
*/


import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger"
import { SalesService } from "./sales.service"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { RolesGuard } from "../common/guards/roles.guard"
import { Roles } from "../common/decorators/roles.decorator"
import { UserRole } from "../common/enums/user-role.enum"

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
}