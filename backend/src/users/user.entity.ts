import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm"
import { Exclude } from "class-transformer"
import { UserRole } from "../common/enums/user-role.enum"
import { Repair } from "../repairs/entities/repair.entity"
import { Sale } from "../sales/entities/sale.entity"

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ unique: true })
  email: string

  @Column()
  @Exclude()
  password: string

  @Column({ type: "enum", enum: UserRole })
  role: UserRole

  @Column({ name: "owner_id", nullable: true })
  ownerId: string

  @OneToMany(() => Repair, (repair) => repair.receiver)
  receivedRepairs: Repair[]

  @OneToMany(() => Repair, (repair) => repair.master)
  assignedRepairs: Repair[]

  @OneToMany(() => Sale, (sale) => sale.seller)
  sales: Sale[]

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date
}


