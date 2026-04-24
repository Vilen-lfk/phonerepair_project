import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { InventoryStatus } from "../../common/enums/inventory-status.enum"
import { decimalTransformer } from "../../common/transformers/decimal.transformer"

@Entity("inventory_items")
export class InventoryItem {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ name: "phone_model" })
  phoneModel: string

  @Column({ name: "memory_gb", type: "int" })
  memoryGb: number

  @Column({ type: "enum", enum: InventoryStatus, default: InventoryStatus.AVAILABLE })
  status: InventoryStatus

  @Column({ type: "decimal", precision: 10, scale: 2, transformer: decimalTransformer })
  price: number

  @Column({ name: "owner_id", nullable: true })
  ownerId: string

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date
}


