import { MigrationInterface, QueryRunner } from "typeorm";

export class UserBuildingsChangeColumn1752817182662 implements MigrationInterface {
    name = 'UserBuildingsChangeColumn1752817182662'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`production_lines\` \`production_lines\` json NULL COMMENT '生産ラインの配列'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`production_lines\` \`production_lines\` json NOT NULL COMMENT '生産ラインの配列'
        `);
    }

}
