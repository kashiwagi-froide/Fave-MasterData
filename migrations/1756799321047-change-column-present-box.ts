import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeColumnPresentBox1756799321047 implements MigrationInterface {
    name = 'ChangeColumnPresentBox1756799321047'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`present_boxes\` CHANGE \`user_id\` \`user_id\` int UNSIGNED NULL COMMENT 'ユーザーID'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`present_boxes\` CHANGE \`user_id\` \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID'
        `);
    }

}
