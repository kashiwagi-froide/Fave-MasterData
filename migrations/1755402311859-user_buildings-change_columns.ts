import { MigrationInterface, QueryRunner } from "typeorm";

export class UserBuildingsChangeColumns1755402311859 implements MigrationInterface {
    name = 'UserBuildingsChangeColumns1755402311859'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`finish_at\` \`finish_at\` datetime NULL COMMENT '建設完了日時'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`finish_at\` \`finish_at\` datetime NOT NULL COMMENT '建設完了日時'
        `);
    }

}
