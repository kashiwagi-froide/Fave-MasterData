import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddUserLoginHash1762582561325 implements MigrationInterface {
  name = 'AddUserLoginHash1762582561325'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`login_hash\` varchar(64) NULL COMMENT 'ログインハッシュ' AFTER \`tutorial\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`login_hash\`
        `)
  }
}
