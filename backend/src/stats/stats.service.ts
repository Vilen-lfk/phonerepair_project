import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { Repair } from "../repairs/entities/repair.entity"
import { Sale } from "../sales/entities/sale.entity"
import { InventoryItem } from "../inventory/entities/inventory-item.entity"
import { TransactionsService } from "../transactions/transactions.service"

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(Repair)
    private readonly repairRepository: Repository<Repair>,
    @InjectRepository(Sale)
    private readonly salesRepository: Repository<Sale>,
    @InjectRepository(InventoryItem)
    private readonly inventoryRepository: Repository<InventoryItem>,
    private readonly transactionsService: TransactionsService,
  ) {}

  async getOverview() {
    const [totalRepairs, totalSales, totalInventory, totalRevenueResult] = await Promise.all([
      this.repairRepository.count(),
      this.salesRepository.count(),
      this.inventoryRepository.count(),
      this.salesRepository
        .createQueryBuilder("sale")
        .select("COALESCE(SUM(sale.price), 0)", "total")
        .getRawOne(),
    ])

    return {
      totalRepairs,
      totalSales,
      totalInventory,
      totalRevenue: Number(totalRevenueResult?.total ?? 0),
    }
  }

  async getCashflow() {
    const transactions = await this.transactionsService.findAll()
    const totals = await this.transactionsService.getTotals()
    return { transactions, totals }
  }
}


