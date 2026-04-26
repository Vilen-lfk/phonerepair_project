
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
import { UserRole } from '../common/enums/user-role.enum';

import { Patch } from '@nestjs/common';

import { CurrentUser } from "../common/decorators/current-user.decorator";
import { User } from "../users/user.entity";




@ApiTags('repairs')
@ApiBearerAuth()
@Controller('repairs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RepairsController {
  constructor(private readonly repairsService: RepairsService) {}

  @Get()
  @ApiQuery({ name: 'role', required: false })
  @ApiQuery({ name: 'userId', required: false })
  @Roles(UserRole.ADMIN, UserRole.RECEIVER, UserRole.MASTER)
  findAll(
  @CurrentUser() user: User,
  @Query('role') role?: string,
  @Query('userId') userId?: string,
) {
  return this.repairsService.findAll(user.ownerId || user.id, role, userId);
}

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.RECEIVER, UserRole.MASTER)
  findOne(
  @Param('id') id: string,
  @CurrentUser() user: User,
) {
  return this.repairsService.findOne(id, user.ownerId || user.id);
}

  @Post()
  @Roles(UserRole.MASTER, UserRole.RECEIVER)
  create(
  @Body() dto: CreateRepairDto,
  @CurrentUser() user: User,
) {
  return this.repairsService.create(dto, user.ownerId || user.id);
}

  @Patch(':id')
  @Roles(UserRole.MASTER, UserRole.ADMIN)
  updateStatus(
  @Param('id') id: string,
  @Body('status') status: string,
  @CurrentUser() user: User,
) {
  return this.repairsService.updateStatus(
    id,
    user.ownerId || user.id,
    status,
  );
}
}





