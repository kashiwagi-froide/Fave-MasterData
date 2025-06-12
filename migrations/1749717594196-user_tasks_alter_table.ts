import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserTasksAlterTable1749717594196 implements MigrationInterface {
  name = 'UserTasksAlterTable1749717594196'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`type\` enum ('townAdvancement', 'townRequest', 'idolRequest') NOT NULL COMMENT 'タスク種別' AFTER \`user_id\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP PRIMARY KEY
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD PRIMARY KEY (\`user_id\`, \`task_mid\`, \`type\`)
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP PRIMARY KEY
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD PRIMARY KEY (\`user_id\`, \`task_mid\`)
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`type\`
        `)
  }
}
