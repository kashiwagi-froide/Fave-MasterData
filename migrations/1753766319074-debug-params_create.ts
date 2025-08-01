import { MigrationInterface, QueryRunner } from "typeorm";

export class DebugParamsCreate1753766319074 implements MigrationInterface {
    name = 'DebugParamsCreate1753766319074'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`_debug_params\` (
                \`key\` varchar(32) NOT NULL COMMENT 'キー',
                \`value\` varchar(255) NOT NULL COMMENT '値',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`key\`)
            ) ENGINE = InnoDB COMMENT = "デバッグパラメーター"
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE \`_debug_params\`
        `);
    }

}
