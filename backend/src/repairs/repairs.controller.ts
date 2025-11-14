import { Body, Controller, Get, Param, Post, Query, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger"
import { RepairsService } from "./repairs.service"
import { CreateRepairDto } from "./dto/create-repair.dto"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"

@ApiTags("repairs")
@Controller("repairs")
export class RepairsController {
  constructor(private readonly repairsService: RepairsService) {}

  @Get()
  @ApiQuery({ name: "role", required: false })
  @ApiQuery({ name: "userId", required: false })
  findAll(@Query("role") role?: string, @Query("userId") userId?: string) {
    return this.repairsService.findAll(role, userId)
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.repairsService.findOne(id)
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateRepairDto) {
    return this.repairsService.create(dto)
  }
}


