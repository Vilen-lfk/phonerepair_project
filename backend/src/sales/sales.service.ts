import { Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Sale } from "./entities/sale.entity"
import { CreateSaleDto } from "./dto/create-sale.dto"
import { UsersService } from "../users/users.service"

import { InventoryItem } from "../inventory/entities/inventory-item.entity"

import { InventoryStatus } from "../common/enums/inventory-status.enum"



@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(Sale)
    private readonly salesRepository: Repository<Sale>,
    private readonly usersService: UsersService,
//
    @InjectRepository(InventoryItem)
    private readonly inventoryRepository: Repository<InventoryItem>,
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

    // 🔍 ищем устройство по модели + памяти + цене
    const device = await this.inventoryRepository.findOne({
      where: {
        phoneModel: dto.phoneModel,
        memoryGb: dto.memoryGb,
        price: dto.price,
        status: InventoryStatus.AVAILABLE
      },
    })

    if (!device) {
      throw new NotFoundException("Устройство не найдено или уже продано")
    }

    // 🔹 создаём продажу
    const sale = this.salesRepository.create({
      phoneModel: device.phoneModel,
      memoryGb: device.memoryGb,
      price: device.price,
      buyerName: dto.buyerName,
      buyerContact: dto.buyerContact,
      notes: dto.notes,
      seller,
    })

    // 🔹 помечаем как продано
    device.status = InventoryStatus.SOLD
    await this.inventoryRepository.save(device)

    return this.salesRepository.save(sale)
  }

  async remove(id: string) {
  const sale = await this.salesRepository.findOne({
    where: { id },
  })

  if (!sale) {
    throw new NotFoundException("Продажа не найдена")
  }

  const device = await this.inventoryRepository.findOne({
    where: {
      phoneModel: sale.phoneModel,
      memoryGb: sale.memoryGb,
      price: sale.price,
      status: InventoryStatus.SOLD,
    },
  })

  if (device) {
    device.status = InventoryStatus.AVAILABLE
    await this.inventoryRepository.save(device)
  }

  await this.salesRepository.delete(id)

  return { message: "Продажа удалена" }
}
}


