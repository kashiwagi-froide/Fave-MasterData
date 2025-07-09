import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserChangeColumn1752034925387 implements MigrationInterface {
  name = 'UserChangeColumn1752034925387'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_login_date\` \`last_logged_in_at\` datetime NULL COMMENT '最終ログイン日時'
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_logged_in_at\` \`last_login_date\` datetime NULL COMMENT '最終ログイン日時'
        `)
  }
}
