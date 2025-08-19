import { MigrationInterface, QueryRunner } from "typeorm";

export class UsersChangeColumn1755587210025 implements MigrationInterface {
    name = 'UsersChangeColumn1755587210025'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_visited_mascot_at\` \`last_visited_mascot_at\` datetime NOT NULL COMMENT 'マスコット最終訪問日時'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE \`last_visited_mascot_at\` \`last_visited_mascot_at\` datetime NULL COMMENT 'マスコット最終訪問日時'
        `);
    }

}
