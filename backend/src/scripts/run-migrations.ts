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

runMigrations()

