import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddUserBuildings1771304643757 implements MigrationInterface {
  name = 'AddUserBuildings1771304643757'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\`
            ADD \`last_upgraded_at\` datetime NULL COMMENT '最終LvUp日時' AFTER \`favorite\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\` DROP COLUMN \`last_upgraded_at\`
        `)
  }
}
