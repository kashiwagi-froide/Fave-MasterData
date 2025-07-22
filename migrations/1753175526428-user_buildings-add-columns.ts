import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserBuildingsAddColumns1753175526428 implements MigrationInterface {
  name = 'UserBuildingsAddColumns1753175526428'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\`
            ADD \`index\` tinyint UNSIGNED NOT NULL COMMENT '建物番号' AFTER \`position_y\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\` DROP COLUMN \`index\`
        `)
  }
}
