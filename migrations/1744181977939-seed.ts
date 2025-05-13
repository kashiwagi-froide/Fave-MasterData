import { hash } from '@node-rs/argon2'
import { MigrationInterface, QueryRunner } from 'typeorm'

export class Seed1744181977939 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const hashed = await hash(`${process.env.PASSWORD_PEPPER}${process.env.SUPER_ADMIN_PASSWORD}`)
    await queryRunner.query(`
        INSERT INTO administrators (email, password, name)
        VALUES
            ('${process.env.SUPER_ADMIN_EMAIL}', '${hashed}', 'システム管理者');
    `)
  }

  //@ts-ignore TS6133
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
