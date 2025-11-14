import { Controller, Get } from "@nestjs/common"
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


