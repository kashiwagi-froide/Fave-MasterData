import { MigrationInterface, QueryRunner } from 'typeorm'

export class UsersChangeColumn1756236351197 implements MigrationInterface {
  name = 'UsersChangeColumn1756236351197'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`live_count_remain\` tinyint NOT NULL COMMENT '残りライブ回数' DEFAULT '0' AFTER \`live_options\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`live_count_remain\`
        `)
  }
}
