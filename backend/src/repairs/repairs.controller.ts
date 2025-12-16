import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { RepairsService } from './repairs.service';
import { CreateRepairDto } from './dto/create-repair.dto';

import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/user-role.enum';



@ApiTags('repairs')
@ApiBearerAuth()
@Controller('repairs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RepairsController {
  constructor(private readonly repairsService: RepairsService) {}

  @Get()
  @ApiQuery({ name: 'role', required: false })
  @ApiQuery({ name: 'userId', required: false })
  @Roles(Role.ADMIN, Role.RECEIVER, Role.MASTER)
  findAll(
    @Query('role') role?: string,
    @Query('userId') userId?: string,
  ) {
    return this.repairsService.findAll(role, userId);
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.RECEIVER, Role.MASTER)
  findOne(@Param('id') id: string) {
    return this.repairsService.findOne(id);
  }

  @Post()
  @Roles(Role.RECEIVER)
  create(@Body() dto: CreateRepairDto) {
    return this.repairsService.create(dto);
  }
}
