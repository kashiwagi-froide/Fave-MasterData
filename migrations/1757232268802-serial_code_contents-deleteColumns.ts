import { MigrationInterface, QueryRunner } from "typeorm";

export class SerialCodeContentsDeleteColumns1757232268802 implements MigrationInterface {
    name = 'SerialCodeContentsDeleteColumns1757232268802'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\` DROP COLUMN \`created_at\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\` DROP COLUMN \`updated_at\`
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\`
            ADD \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
        `);
        await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\`
            ADD \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
        `);
    }

}
