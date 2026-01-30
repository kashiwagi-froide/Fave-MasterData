import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddUserRestore1769201415992 implements MigrationInterface {
  name = 'AddUserRestore1769201415992'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`restore_request\` json NULL COMMENT 'プレイヤー復旧の要求情報' AFTER \`current_live\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`restore_result\` json NULL COMMENT 'プレイヤー復旧の結果情報' AFTER \`restore_request\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`restore_result\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`restore_request\`
        `)
  }
}
