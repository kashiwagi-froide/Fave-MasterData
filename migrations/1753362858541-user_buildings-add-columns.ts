import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserBuildingsAddColumns1753362858541 implements MigrationInterface {
  name = 'UserBuildingsAddColumns1753362858541'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\`
            ADD \`reversed\` tinyint UNSIGNED NOT NULL COMMENT '反転フラグ' AFTER \`position_y\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\` DROP COLUMN \`reversed\`
        `)
  }
}
