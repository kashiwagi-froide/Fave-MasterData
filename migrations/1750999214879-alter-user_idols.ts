import { MigrationInterface, QueryRunner } from 'typeorm'

export class AlterUserIdols1750999214879 implements MigrationInterface {
  name = 'AlterUserIdols1750999214879'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_idols\`
            ADD \`request_present_count\` smallint UNSIGNED NOT NULL COMMENT 'プレゼント要求に応えた回数' DEFAULT '0' AFTER \`fan_count\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\`
            ADD \`mvp_count\` smallint UNSIGNED NOT NULL COMMENT 'ライブでMVPを獲得した回数' DEFAULT '0' AFTER \`request_present_count\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` DROP COLUMN \`mvp_count\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` DROP COLUMN \`request_present_count\`
        `)
  }
}
