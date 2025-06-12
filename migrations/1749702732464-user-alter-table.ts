import { MigrationInterface, QueryRunner } from "typeorm";

export class UserAlterTable1749702732464 implements MigrationInterface {
    name = 'UserAlterTable1749702732464'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`coin_total\` int UNSIGNED NOT NULL COMMENT '総獲得コイン' DEFAULT '0' AFTER \`coin\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`last_login_date\` datetime NOT NULL COMMENT '最終ログイン日時' DEFAULT CURRENT_TIMESTAMP AFTER \`tutorial\`
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`last_login_date\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`coin_total\`
        `);
    }

}
