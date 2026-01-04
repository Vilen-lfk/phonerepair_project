/*import "reflect-metadata"
import { DataSource } from "typeorm"
import { config } from "dotenv"

config()

const dataSource = new DataSource({
  type: "postgres",
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,*/

  //entities: ["src/**/*.entity.ts"],
  /*migrations: ["src/database/migrations/*.ts"],

  synchronize: false,
  logging: true,
})

export default dataSource*/



import "reflect-metadata"
import { DataSource } from "typeorm"

export default new DataSource({
  type: "postgres",
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,

  entities: ["dist/**/*.entity.js"],
  migrations: ["dist/src/database/migrations/*.js"],

  synchronize: false,
  logging: true,
})
