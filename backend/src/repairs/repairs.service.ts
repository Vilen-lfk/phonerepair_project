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

  /*async findAll(role?: string, userId?: string): Promise<Repair[]> {
    if (role === UserRole.RECEIVER && userId) {
      return this.repairRepository.find({
        where: { receiver: { id: userId } },
        order: { createdAt: "DESC" },
      })
    }

    if (role === UserRole.MASTER && userId) {
      return this.repairRepository.find({
        where: { master: { id: userId } },
        order: { createdAt: "DESC" },
      })
    }

    return this.repairRepository.find({ order: { createdAt: "DESC" } })
  }*/







    
    //поменяяяяял
  async findAll(role?: string, userId?: string) {
    // если нет фильтров — вернуть ВСЁ
    if (!role && !userId) {
      return this.repairRepository.find({
        relations: ["receiver", "master"],
      })
    }

    // если фильтр по роли
    if (role === "RECEIVER" && userId) {
      return this.repairRepository.find({
        where: { receiver: { id: userId } },
        relations: ["receiver", "master"],
      })
    }

    if (role === "MASTER" && userId) {
      return this.repairRepository.find({
        where: { master: { id: userId } },
        relations: ["receiver", "master"],
      })
    }

    // fallback — чтобы НЕ БЫЛО 500
    return this.repairRepository.find({
      relations: ["receiver", "master"],
    })
  }








  async findOne(id: string): Promise<Repair> {
    const repair = await this.repairRepository.findOne({ where: { id } })
    if (!repair) {
      throw new NotFoundException("Заявка не найдена")
    }
    return repair
  }

  async create(dto: CreateRepairDto): Promise<Repair> {
    const receiver = await this.usersService.findById(dto.receiverId)
    if (!receiver) {
      throw new NotFoundException("Ответственный не найден")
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
    })

    return this.repairRepository.save(repair)
  }





  async updateStatus(id: string, status: string): Promise<Repair> {
    const repair = await this.repairRepository.findOne({ where: { id } });

    if (!repair) {
     throw new NotFoundException("Заявка не найдена");
   }

   repair.status = status as RepairStatus;

   return this.repairRepository.save(repair);
  }
}


