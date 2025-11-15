import { MigrationInterface, QueryRunner } from 'typeorm'

export class ChangeNotices1763127033180 implements MigrationInterface {
  name = 'ChangeNotices1763127033180'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`notices\` DROP COLUMN \`banner_image_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\` DROP COLUMN \`home_display\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\`
            ADD \`banner_resource_id\` varchar(64) NULL COMMENT 'バナーリソースID' AFTER \`tag\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`notices\` DROP COLUMN \`banner_resource_id\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\`
            ADD \`home_display\` tinyint UNSIGNED NOT NULL COMMENT 'ホームバナーに表示するか' DEFAULT '0'
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\`
            ADD \`banner_image_mid\` varchar(64) NULL COMMENT 'バナーMID'
        `)
  }
}
