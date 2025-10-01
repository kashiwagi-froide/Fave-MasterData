import { MigrationInterface, QueryRunner } from 'typeorm'

export class SerialCodsAddColumn1759303378356 implements MigrationInterface {
  name = 'SerialCodsAddColumn1759303378356'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`serial_codes\`
            ADD \`memo\` varchar(1024) NULL COMMENT 'メモ' AFTER \`enabled\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`memo\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`memo\` varchar(1024) NULL COMMENT 'ユーザー状態メモ' AFTER \`status\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`memo\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`memo\` varchar(255) NULL COMMENT 'ユーザー状態メモ'
        `)
    await queryRunner.query(`
            ALTER TABLE \`serial_codes\` DROP COLUMN \`memo\`
        `)
  }
}
