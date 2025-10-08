import { MigrationInterface, QueryRunner } from "typeorm";

export class UsersChangeColumn1759910469165 implements MigrationInterface {
    name = 'UsersChangeColumn1759910469165'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`status\` \`status\` enum ('active', 'ban', 'maintainer') NOT NULL COMMENT '状態'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`status\` \`status\` enum ('active', 'ban') NOT NULL COMMENT '状態'
        `);
    }

}
