import { MigrationInterface, QueryRunner } from "typeorm";

export class SerialCodes1756781459677 implements MigrationInterface {
    name = 'SerialCodes1756781459677'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`user_serial_codes\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`serial_code_id\` int UNSIGNED NOT NULL COMMENT 'シリアルコード：コードID',
                \`received_at\` datetime NULL COMMENT '受取日時',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`serial_code_id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー：使用シリアルコード"
        `);
        await queryRunner.query(`
            CREATE TABLE \`serial_code_contents\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`serial_code_id\` int UNSIGNED NOT NULL COMMENT 'シリアルコードID',
                \`code\` varchar(16) NOT NULL COMMENT 'コード',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                UNIQUE INDEX \`IDX_60fccbc4bdfb8817e0de157e76\` (\`code\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "シリアルコード：コード"
        `);
        await queryRunner.query(`
            CREATE TABLE \`serial_codes\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`type\` enum ('general', 'individual') NOT NULL COMMENT '種別',
                \`name\` varchar(255) NOT NULL COMMENT 'シリアルコード名',
                \`contents\` json NOT NULL COMMENT 'プレゼント内容の配列',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`receivable_begin_at\` datetime NOT NULL COMMENT '受取開始日時',
                \`receivable_end_at\` datetime NOT NULL COMMENT '受取終了日時',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "シリアルコード"
        `);
        await queryRunner.query(`
            ALTER TABLE \`present_boxes\`
            ADD \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`present_boxes\` DROP COLUMN \`user_id\`
        `);
        await queryRunner.query(`
            DROP TABLE \`serial_codes\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_60fccbc4bdfb8817e0de157e76\` ON \`serial_code_contents\`
        `);
        await queryRunner.query(`
            DROP TABLE \`serial_code_contents\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_serial_codes\`
        `);
    }

}
