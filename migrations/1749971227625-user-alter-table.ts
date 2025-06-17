import { MigrationInterface, QueryRunner } from "typeorm";

export class UserAlterTable1749971227625 implements MigrationInterface {
    name = 'UserAlterTable1749971227625'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_login_date\` \`last_login_date\` datetime NULL COMMENT '最終ログイン日時'
        `);
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`birthday\` \`birthday\` date NULL COMMENT '生年月日'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`birthday\` \`birthday\` date NOT NULL COMMENT '生年月日'
        `);
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_login_date\` \`last_login_date\` datetime NOT NULL COMMENT '最終ログイン日時' DEFAULT CURRENT_TIMESTAMP
        `);
    }

}
