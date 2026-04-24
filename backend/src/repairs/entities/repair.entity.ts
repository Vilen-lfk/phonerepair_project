import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm"
import { RepairStatus } from "../../common/enums/repair-status.enum"
import { RepairPriority } from "../../common/enums/repair-priority.enum"
import { User } from "../../users/user.entity"
import { decimalTransformer } from "../../common/transformers/decimal.transformer"

@Entity("repairs")
export class Repair {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ name: "phone_model" })
  phoneModel: string

  @Column({ name: "client_name" })
  clientName: string

  @Column({ name: "contact_phone" })
  contactPhone: string

  @Column({ name: "issue_description", type: "text" })
  issueDescription: string

  @Column({ type: "enum", enum: RepairPriority, default: RepairPriority.NORMAL })
  priority: RepairPriority

  @Column({ type: "enum", enum: RepairStatus, default: RepairStatus.RECEIVED })
  status: RepairStatus

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0, transformer: decimalTransformer })
  prepayment: number

  @ManyToOne(() => User, (user) => user.receivedRepairs, { eager: true, nullable: true })
  @JoinColumn({ name: "receiver_id" })
  receiver?: User

  @ManyToOne(() => User, (user) => user.assignedRepairs, { eager: true, nullable: true })
  @JoinColumn({ name: "master_id" })
  master?: User

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date

  @Column({ name: "owner_id", nullable: true })
  ownerId: string

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date
}


