/*import "dotenv/config"
import "reflect-metadata"
import { dataSource } from "../../typeorm.config"



async function runMigrations() {
  try {
    await dataSource.initialize()
    console.log("Database connected")
    
    const migrations = await dataSource.runMigrations()
    console.log(`Applied ${migrations.length} migrations`)
    
    for (const migration of migrations) {
      console.log(`- ${migration.name}`)
    }
    
    await dataSource.destroy()
    process.exit(0)
  } catch (error) {
    console.error("Migration failed:", error)
    process.exit(1)
  }
}

console.log('DB_PASSWORD:', process.env.DB_PASSWORD)
console.log('DB_USERNAME:', process.env.DB_USERNAME)


runMigrations()
*/

/*import "reflect-metadata"
import dataSource from "../database/data-source"

async function run() {
  try {
    await dataSource.initialize()
    console.log("✅ DataSource initialized")

    const migrations = await dataSource.runMigrations()
    console.log("✅ Migrations executed:", migrations.map(m => m.name))

    await dataSource.destroy()
    process.exit(0)
  } catch (error) {
    console.error("❌ Migration error:", error)
    process.exit(1)
  }
}

run()*/




import "reflect-metadata"
import dataSource from "../database/data-source"

async function run() {
  console.log("🚀 Starting migrations...")

  await dataSource.initialize()
  console.log("✅ DataSource initialized")

  const migrations = await dataSource.runMigrations()
  console.log("✅ Migrations executed:", migrations.map(m => m.name))

  await dataSource.destroy()
  process.exit(0)
}

run().catch(err => {
  console.error("❌ Migration error:", err)
  process.exit(1)
})
