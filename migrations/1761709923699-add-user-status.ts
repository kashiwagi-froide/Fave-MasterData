import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserStatus1761709923699 implements MigrationInterface {
    name = 'AddUserStatus1761709923699'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`status\` \`status\` enum ('active', 'ban', 'maintainer', 'purchaseTester') NOT NULL COMMENT '状態'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`status\` \`status\` enum ('active', 'ban', 'maintainer') NOT NULL COMMENT '状態'
        `);
    }

}
