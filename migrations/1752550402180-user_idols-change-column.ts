import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserIdolsChangeColumn1752550402180 implements MigrationInterface {
  name = 'UserIdolsChangeColumn1752550402180'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_idols\`
            ADD \`request_present_item_mid\` char(64) NULL COMMENT '要求プレゼントアイテムMID' AFTER \`last_tension_up_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\`
            ADD \`last_request_present_at\` datetime NULL COMMENT '最終プレゼント要求達成日時' AFTER \`request_present_item_mid\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` DROP COLUMN \`last_request_present_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` DROP COLUMN \`request_present_item_mid\`
        `)
  }
}
