-- Insert users (password: Password123!)
INSERT INTO "users" ("email", "password", "role") VALUES
  ('receiver@example.com', '$2b$10$4J1G00aiq4y6ibgVFfw4C.VVsIrkKxNITLgmv9/dHzB/xHLJtvyaq', 'receiver'),
  ('master@example.com', '$2b$10$4J1G00aiq4y6ibgVFfw4C.VVsIrkKxNITLgmv9/dHzB/xHLJtvyaq', 'master'),
  ('seller@example.com', '$2b$10$4J1G00aiq4y6ibgVFfw4C.VVsIrkKxNITLgmv9/dHzB/xHLJtvyaq', 'seller'),
  ('admin@example.com', '$2b$10$4J1G00aiq4y6ibgVFfw4C.VVsIrkKxNITLgmv9/dHzB/xHLJtvyaq', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Get user IDs for foreign keys
DO $$
DECLARE
  receiver_id uuid;
  master_id uuid;
  seller_id uuid;
BEGIN
  SELECT id INTO receiver_id FROM "users" WHERE email = 'receiver@example.com';
  SELECT id INTO master_id FROM "users" WHERE email = 'master@example.com';
  SELECT id INTO seller_id FROM "users" WHERE email = 'seller@example.com';

  -- Insert repairs
  INSERT INTO "repairs" ("phone_model", "client_name", "contact_phone", "issue_description", "priority", "status", "prepayment", "receiver_id", "master_id") VALUES
    ('iPhone 14 Pro', 'Иван Петров', '+79990000001', 'Разбит экран, не работает FaceID', 'high', 'received', 5000, receiver_id, master_id),
    ('Samsung Galaxy S23', 'Мария Смирнова', '+79990000002', 'Затоплен, не включается', 'normal', 'in_progress', 0, receiver_id, master_id),
    ('Xiaomi 13', 'Алексей Иванов', '+79990000003', 'Не заряжается, вероятно проблема с контроллером', 'low', 'completed', 0, receiver_id, master_id)
  ON CONFLICT DO NOTHING;

  -- Insert sales
  INSERT INTO "sales" ("phone_model", "memory_gb", "buyer_name", "buyer_contact", "price", "notes", "seller_id") VALUES
    ('iPhone 15 Pro Max', 512, 'Дмитрий Федоров', '+79995554411', 125000, 'Полная комплектация', seller_id),
    ('Samsung Galaxy S24', 256, 'Анна Белова', 'anna@example.com', 99000, '+ чехол', seller_id)
  ON CONFLICT DO NOTHING;
END $$;

-- Insert inventory items
INSERT INTO "inventory_items" ("phone_model", "memory_gb", "status", "price") VALUES
  ('iPhone 15 Pro', 256, 'available', 110000),
  ('Google Pixel 8 Pro', 256, 'available', 89000),
  ('Samsung Galaxy S24 Ultra', 512, 'reserved', 135000),
  ('iPhone 13', 128, 'sold', 65000)
ON CONFLICT DO NOTHING;

-- Insert transactions
INSERT INTO "transactions" ("type", "category", "amount", "responsible", "operation_date") VALUES
  ('income', 'Продажи устройств', 125000, 'Мария', NOW() - interval '1 day'),
  ('income', 'Продажи устройств', 99000, 'Мария', NOW() - interval '3 day'),
  ('expense', 'Закупка запчастей', 45000, 'Склад', NOW() - interval '5 day'),
  ('expense', 'Зарплата мастерам', 60000, 'Бухгалтерия', NOW() - interval '8 day')
ON CONFLICT DO NOTHING;

-- Mark migration as applied
INSERT INTO "migrations" ("timestamp", "name") VALUES
  (1710000000000, 'InitSchema1710000000000')
ON CONFLICT DO NOTHING;

