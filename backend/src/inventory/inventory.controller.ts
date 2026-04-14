import { Controller, Get, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger"
import { InventoryService } from "./inventory.service"
import { InventoryQueryDto } from "./dto/inventory-query.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { RolesGuard } from "../common/guards/roles.guard"
import { Roles } from "../common/decorators/roles.decorator"
import { UserRole } from "../common/enums/user-role.enum"
import { Delete, Param, Post, Body } from "@nestjs/common"


@ApiTags("inventory")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("inventory")
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SELLER)
  findAll(@Query() query: InventoryQueryDto) {
    return this.inventoryService.findAll(query.status)
  }

  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body() dto: any) {
    return this.inventoryService.create(dto)
  }

  @Delete(":id")
  @Roles(UserRole.ADMIN)
  remove(@Param("id") id: string) {
    return this.inventoryService.remove(id)
  }
}


