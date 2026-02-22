/*import { Controller, Get } from "@nestjs/common"
import { ApiTags } from "@nestjs/swagger"
import { StatsService } from "./stats.service"

@ApiTags("stats")
@Controller("stats")
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get("overview")
  getOverview() {
    return this.statsService.getOverview()
  }

  @Get("cashflow")
  getCashflow() {
    return this.statsService.getCashflow()
  }
}
*/

import { Controller, Get, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger"
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { StatsService } from "./stats.service"

@ApiTags("stats")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("stats")
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get("overview")
  getOverview() {
    return this.statsService.getOverview()
  }

  @Get("cashflow")
  getCashflow() {
    return this.statsService.getCashflow()
  }
}
