import { Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Repair } from "./entities/repair.entity"
import { CreateRepairDto } from "./dto/create-repair.dto"
import { UsersService } from "../users/users.service"
import { UserRole } from "../common/enums/user-role.enum"
import { RepairStatus } from "../common/enums/repair-status.enum"

@Injectable()
export class RepairsService {
  constructor(
    @InjectRepository(Repair)
    private readonly repairRepository: Repository<Repair>,
    private readonly usersService: UsersService,
  ) {}


  async create(dto: CreateRepairDto, ownerId: string): Promise<Repair> {
  const receiver = await this.usersService.findById(dto.receiverId);

  if (!receiver) {
    throw new NotFoundException("Ответственный не найден");
  }

  const repair = this.repairRepository.create({
    phoneModel: dto.phoneModel,
    clientName: dto.clientName,
    contactPhone: dto.contactPhone,
    issueDescription: dto.issueDescription,
    priority: dto.priority,
    prepayment: dto.prepayment ?? 0,
    status: RepairStatus.RECEIVED,
    receiver,
    ownerId,
  });

  return this.repairRepository.save(repair);
}
    
    //поменяяяяял
async findAll(ownerId: string, role?: string, userId?: string) {
  const where: any = {
    ownerId,
  };

  if (role === UserRole.RECEIVER && userId) {
    where.receiver = { id: userId };
  }

  if (role === UserRole.MASTER && userId) {
    where.master = { id: userId };
  }

  return this.repairRepository.find({
    where,
    relations: ["receiver", "master"],
    order: { createdAt: "DESC" },
  });
}








async findOne(id: string, ownerId: string): Promise<Repair> {
  const repair = await this.repairRepository.findOne({
    where: { id, ownerId },
    relations: ["receiver", "master"],
  });

  if (!repair) {
    throw new NotFoundException("Заявка не найдена");
  }

  return repair;
}





 async updateStatus(id: string, ownerId: string, status: string): Promise<Repair> {
  const repair = await this.repairRepository.findOne({
    where: { id, ownerId },
  });

  if (!repair) {
    throw new NotFoundException("Заявка не найдена");
  }

  repair.status = status as RepairStatus;

  return this.repairRepository.save(repair);
}
}


