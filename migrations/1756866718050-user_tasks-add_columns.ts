import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserTasksAddColumns1756866718050 implements MigrationInterface {
  name = 'UserTasksAddColumns1756866718050'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`generated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) COMMENT '発生日時' AFTER \`received\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            CHANGE \`generated_at\` \`generated_at\` datetime(6) NOT NULL COMMENT '発生日時'
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`generated_at\`
        `)
  }
}
