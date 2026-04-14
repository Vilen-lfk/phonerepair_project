import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { InventoryItem } from "./entities/inventory-item.entity"
import { InventoryStatus } from "../common/enums/inventory-status.enum"

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(InventoryItem)
    private readonly inventoryRepository: Repository<InventoryItem>,
  ) {}

  findAll(status?: InventoryStatus) {
    if (status) {
      return this.inventoryRepository.find({
        where: { status },
        order: { createdAt: "DESC" },
      })
    }
    return this.inventoryRepository.find({ order: { createdAt: "DESC" } })
  }

  async create(dto: any) {
    return this.inventoryRepository.save(dto)
  }

  async remove(id: string) {
    return this.inventoryRepository.delete(id)
  }
}




