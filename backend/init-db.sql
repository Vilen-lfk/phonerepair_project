-- Create extension for UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS "users" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "email" varchar NOT NULL UNIQUE,
  "password" varchar NOT NULL,
  "role" varchar NOT NULL,
  "created_at" timestamptz DEFAULT now(),
  "updated_at" timestamptz DEFAULT now()
);

-- Create repairs table
CREATE TABLE IF NOT EXISTS "repairs" (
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
);

-- Create sales table
CREATE TABLE IF NOT EXISTS "sales" (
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
);

-- Create inventory_items table
CREATE TABLE IF NOT EXISTS "inventory_items" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "phone_model" varchar NOT NULL,
  "memory_gb" integer NOT NULL,
  "status" varchar NOT NULL,
  "price" numeric(10,2) NOT NULL,
  "created_at" timestamptz DEFAULT now(),
  "updated_at" timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS "transactions" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "type" varchar NOT NULL,
  "category" varchar NOT NULL,
  "amount" numeric(12,2) NOT NULL,
  "responsible" varchar NOT NULL,
  "operation_date" timestamptz DEFAULT now()
);

-- Create migrations table for TypeORM
CREATE TABLE IF NOT EXISTS "migrations" (
  "id" SERIAL PRIMARY KEY,
  "timestamp" BIGINT NOT NULL,
  "name" VARCHAR NOT NULL
);

