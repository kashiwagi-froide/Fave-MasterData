import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserTasksChangeColumns1756899714771 implements MigrationInterface {
  name = 'UserTasksChangeColumns1756899714771'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`generated_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`index\` tinyint UNSIGNED NULL COMMENT '並び順' AFTER \`received\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`index\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`generated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) COMMENT '発生日時' AFTER \`received\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` CHANGE \`generated_at\` \`generated_at\` datetime(6) NOT NULL COMMENT '発生日時'
        `)
  }
}
