import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserTasksUserBuildingsAlterTable1750736259468 implements MigrationInterface {
  name = 'UserTasksUserBuildingsAlterTable1750736259468'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\`
            ADD \`orders\` json NULL COMMENT 'オーダー販売' AFTER \`production_lines\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`deliveries\` json NULL COMMENT '納品タスクのアイテム情報' AFTER \`value\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`deliveries\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\` DROP COLUMN \`orders\`
        `)
  }
}
