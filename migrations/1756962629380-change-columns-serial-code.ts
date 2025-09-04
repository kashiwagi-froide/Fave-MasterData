import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeColumnsSerialCode1756962629380 implements MigrationInterface {
    name = 'ChangeColumnsSerialCode1756962629380'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`serial_codes\` DROP COLUMN \`user_id\`
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`serial_codes\`
            ADD \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID'
        `);
    }

}
