import '@environment'
import 'reflect-metadata'
import { DataSource } from 'typeorm'

const __dirname = import.meta.dirname

export const dbDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  logging: true,
  entities: [__dirname + '/entities/*.{ts,js}'],
  migrations: [__dirname + '/migrations/*.ts'],
  migrationsTableName: '__migrations',
})
