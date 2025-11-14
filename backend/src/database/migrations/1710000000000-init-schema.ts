import { MigrationInterface, QueryRunner } from "typeorm"
import * as bcrypt from "bcrypt"
import { UserRole } from "../../common/enums/user-role.enum"
import { RepairPriority } from "../../common/enums/repair-priority.enum"
import { RepairStatus } from "../../common/enums/repair-status.enum"
import { InventoryStatus } from "../../common/enums/inventory-status.enum"
import { TransactionType } from "../../transactions/entities/transaction.entity"

export class InitSchema1710000000000 implements MigrationInterface {
  name = "InitSchema1710000000000"

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`)
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "email" varchar NOT NULL UNIQUE,
        "password" varchar NOT NULL,
        "role" varchar NOT NULL,
        "created_at" timestamptz DEFAULT now(),
        "updated_at" timestamptz DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "repairs" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "phone_model" varchar NOT NULL,
        "client_name" varchar NOT NULL,
        "contact_phone" varchar NOT NULL,
        "issue_description" text NOT NULL,
        "priority" varchar NOT NULL,
        "status" varchar NOT NULL,
        "prepayment" numeric(10,2) DEFAULT 0,
        "receiver_id" uuid,
        "master_id" uuid,
        "created_at" timestamptz DEFAULT now(),
        "updated_at" timestamptz DEFAULT now(),
        CONSTRAINT "FK_repair_receiver" FOREIGN KEY ("receiver_id") REFERENCES "users"("id"),
        CONSTRAINT "FK_repair_master" FOREIGN KEY ("master_id") REFERENCES "users"("id")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "sales" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "phone_model" varchar NOT NULL,
        "memory_gb" integer NOT NULL,
        "buyer_name" varchar NOT NULL,
        "buyer_contact" varchar NOT NULL,
        "price" numeric(10,2) NOT NULL,
        "notes" text,
        "seller_id" uuid NOT NULL,
        "created_at" timestamptz DEFAULT now(),
        CONSTRAINT "FK_sale_seller" FOREIGN KEY ("seller_id") REFERENCES "users"("id")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "inventory_items" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "phone_model" varchar NOT NULL,
        "memory_gb" integer NOT NULL,
        "status" varchar NOT NULL,
        "price" numeric(10,2) NOT NULL,
        "created_at" timestamptz DEFAULT now(),
        "updated_at" timestamptz DEFAULT now()
      )
    `)

    await queryRunner.query(`
      CREATE TABLE "transactions" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "type" varchar NOT NULL,
        "category" varchar NOT NULL,
        "amount" numeric(12,2) NOT NULL,
        "responsible" varchar NOT NULL,
        "operation_date" timestamptz DEFAULT now()
      )
    `)

    const passwordHash = await bcrypt.hash("Password123!", 10)

    const users = [
      { email: "receiver@example.com", role: UserRole.RECEIVER },
      { email: "master@example.com", role: UserRole.MASTER },
      { email: "seller@example.com", role: UserRole.SELLER },
      { email: "admin@example.com", role: UserRole.ADMIN },
    ]

    const userIds: Record<string, string> = {}

    for (const user of users) {
      const result = await queryRunner.query(
        `INSERT INTO "users" ("email","password","role") VALUES ($1,$2,$3) RETURNING id`,
        [user.email, passwordHash, user.role],
      )
      userIds[user.role] = result[0].id
    }

    await queryRunner.query(
      `
      INSERT INTO "repairs"
        ("phone_model","client_name","contact_phone","issue_description","priority","status","prepayment","receiver_id","master_id")
      VALUES
        ('iPhone 14 Pro','Иван Петров','+79990000001','Разбит экран, не работает FaceID',$1,$2,5000,$3,$4),
        ('Samsung Galaxy S23','Мария Смирнова','+79990000002','Затоплен, не включается',$5,$6,0,$3,$4),
        ('Xiaomi 13','Алексей Иванов','+79990000003','Не заряжается, вероятно проблема с контроллером',$7,$8,0,$3,$4)
    `,
      [
        RepairPriority.HIGH,
        RepairStatus.RECEIVED,
        userIds[UserRole.RECEIVER],
        userIds[UserRole.MASTER],
        RepairPriority.NORMAL,
        RepairStatus.IN_PROGRESS,
        RepairPriority.LOW,
        RepairStatus.COMPLETED,
      ],
    )

    await queryRunner.query(
      `
      INSERT INTO "sales"
        ("phone_model","memory_gb","buyer_name","buyer_contact","price","notes","seller_id")
      VALUES
        ('iPhone 15 Pro Max',512,'Дмитрий Федоров','+79995554411',125000,'Полная комплектация',$1),
        ('Samsung Galaxy S24',256,'Анна Белова','anna@example.com',99000,'+ чехол',$1)
    `,
      [userIds[UserRole.SELLER]],
    )

    await queryRunner.query(
      `
      INSERT INTO "inventory_items"
        ("phone_model","memory_gb","status","price")
      VALUES
        ('iPhone 15 Pro',256,$1,110000),
        ('Google Pixel 8 Pro',256,$1,89000),
        ('Samsung Galaxy S24 Ultra',512,$2,135000),
        ('iPhone 13',128,$3,65000)
    `,
      [InventoryStatus.AVAILABLE, InventoryStatus.RESERVED, InventoryStatus.SOLD],
    )

    await queryRunner.query(
      `
      INSERT INTO "transactions"
        ("type","category","amount","responsible","operation_date")
      VALUES
        ($1,'Продажи устройств',125000,'Мария',NOW() - interval '1 day'),
        ($1,'Продажи устройств',99000,'Мария',NOW() - interval '3 day'),
        ($2,'Закупка запчастей',45000,'Склад',NOW() - interval '5 day'),
        ($2,'Зарплата мастерам',60000,'Бухгалтерия',NOW() - interval '8 day')
    `,
      [TransactionType.INCOME, TransactionType.EXPENSE],
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "transactions"`)
    await queryRunner.query(`DROP TABLE "inventory_items"`)
    await queryRunner.query(`DROP TABLE "sales"`)
    await queryRunner.query(`DROP TABLE "repairs"`)
    await queryRunner.query(`DROP TABLE "users"`)
  }
}


