import { AdminPermission } from '@/database/commons/enums'
import { hash } from '@node-rs/argon2'
import { MigrationInterface, QueryRunner } from 'typeorm'

export class Seed1757580827476 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const hashed = await hash(`${process.env.PASSWORD_PEPPER}${process.env.SUPER_ADMIN_PASSWORD}`)
    await queryRunner.query(`
        INSERT INTO administrators (role_id, email, password, name, enabled)
        VALUES
            (1, '${process.env.SUPER_ADMIN_EMAIL}', '${hashed}', 'システム管理者', 1);
    `)

    const permissionsJson = JSON.stringify(Object.values(AdminPermission))
    await queryRunner.query(`
      INSERT INTO administrator_roles (id, name, permissions)
      VALUES (1, 'システム管理者', '${permissionsJson}');
    `)
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {}
}
