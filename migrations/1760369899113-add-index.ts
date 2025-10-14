import { MigrationInterface, QueryRunner } from "typeorm";

export class AddIndex1760369899113 implements MigrationInterface {
    name = 'AddIndex1760369899113'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE INDEX \`IDX_beef9438aecf17f244edf44ccc\` ON \`user_received_logs\` (\`user_id\`)
        `);
        await queryRunner.query(`
            CREATE INDEX \`IDX_f88791257c01f34d22689c9bc3\` ON \`present_boxes\` (\`user_id\`)
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP INDEX \`IDX_f88791257c01f34d22689c9bc3\` ON \`present_boxes\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_beef9438aecf17f244edf44ccc\` ON \`user_received_logs\`
        `);
    }

}
