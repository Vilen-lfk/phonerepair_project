/*import { Controller, Get, Query } from "@nestjs/common"
import { ApiTags } from "@nestjs/swagger"
import { InventoryService } from "./inventory.service"
import { InventoryQueryDto } from "./dto/inventory-query.dto"


@ApiTags("inventory")
@Controller("inventory")
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  findAll(@Query() query: InventoryQueryDto) {
    return this.inventoryService.findAll(query.status)
  }
}








import { Controller, Get, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger"
import { InventoryService } from "./inventory.service"
import { InventoryQueryDto } from "./dto/inventory-query.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"

@ApiTags("inventory")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("inventory")
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  findAll(@Query() query: InventoryQueryDto) {
    return this.inventoryService.findAll(query.status)
  }
}

*/



import { Controller, Get, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger"
import { InventoryService } from "./inventory.service"
import { InventoryQueryDto } from "./dto/inventory-query.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { RolesGuard } from "../common/guards/roles.guard"
import { Roles } from "../common/decorators/roles.decorator"
import { UserRole } from "../common/enums/user-role.enum"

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
}
