import { Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Sale } from "./entities/sale.entity"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { UsersService } from "../users/users.service"

@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(Sale)
    private readonly salesRepository: Repository<Sale>,
    private readonly usersService: UsersService,
  ) {}

  async findAll(sellerId?: string): Promise<Sale[]> {
    if (sellerId) {
      return this.salesRepository.find({
        where: { seller: { id: sellerId } },
        order: { createdAt: "DESC" },
      })
    }
    return this.salesRepository.find({ order: { createdAt: "DESC" } })
  }

  async create(dto: CreateSaleDto): Promise<Sale> {
    const seller = await this.usersService.findById(dto.sellerId)
    if (!seller) {
      throw new NotFoundException("Продавец не найден")
    }

    const sale = this.salesRepository.create({
      phoneModel: dto.phoneModel,
      memoryGb: dto.memoryGb,
      buyerName: dto.buyerName,
      buyerContact: dto.buyerContact,
      price: dto.price,
      notes: dto.notes,
      seller,
    })

    return this.salesRepository.save(sale)
  }

  async remove(id: string) {
    return this.salesRepository.delete(id)
  }
}


