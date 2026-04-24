import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { User } from "../../users/user.entity"
import { decimalTransformer } from "../../common/transformers/decimal.transformer"

@Entity("sales")
export class Sale {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ name: "phone_model" })
  phoneModel: string

  @Column({ name: "memory_gb", type: "int" })
  memoryGb: number

  @Column({ name: "buyer_name" })
  buyerName: string

  @Column({ name: "buyer_contact" })
  buyerContact: string

  @Column({ type: "decimal", precision: 10, scale: 2, transformer: decimalTransformer })
  price: number

  @Column({ type: "text", nullable: true })
  notes?: string

  @ManyToOne(() => User, (user) => user.sales, { eager: true })
  @JoinColumn({ name: "seller_id" })
  seller: User

  @Column({ name: "owner_id", nullable: true })
  ownerId: string

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date
}


