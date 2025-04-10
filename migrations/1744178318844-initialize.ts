import { MigrationInterface, QueryRunner } from "typeorm";

export class Initialize1744178318844 implements MigrationInterface {
    name = 'Initialize1744178318844'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`users\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`uid\` char(64) NOT NULL COMMENT 'ゲームユーザーID',
                \`name\` varchar(32) NOT NULL COMMENT '名前',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                UNIQUE INDEX \`IDX_6e20ce1edf0678a09f1963f958\` (\`uid\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー"
        `);
        await queryRunner.query(`
            CREATE TABLE \`login_tokens\` (
                \`id\` char(64) NOT NULL COMMENT 'トークン',
                \`uid\` char(64) NOT NULL COMMENT 'ゲームユーザーID',
                \`expired_at\` datetime NOT NULL COMMENT '有効期限日時',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                UNIQUE INDEX \`IDX_50ecc1aeed8883f0f969a485c5\` (\`uid\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ログイントークン"
        `);
        await queryRunner.query(`
            CREATE TABLE \`administrators\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`email\` varchar(64) NOT NULL COMMENT 'ログインメールアドレス',
                \`password\` varchar(255) NOT NULL COMMENT 'ログインパスワードハッシュ',
                \`name\` varchar(32) NOT NULL COMMENT '名前',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                UNIQUE INDEX \`IDX_4ee5216a00cb99b2dede98509c\` (\`email\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "管理者"
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP INDEX \`IDX_4ee5216a00cb99b2dede98509c\` ON \`administrators\`
        `);
        await queryRunner.query(`
            DROP TABLE \`administrators\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_50ecc1aeed8883f0f969a485c5\` ON \`login_tokens\`
        `);
        await queryRunner.query(`
            DROP TABLE \`login_tokens\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_6e20ce1edf0678a09f1963f958\` ON \`users\`
        `);
        await queryRunner.query(`
            DROP TABLE \`users\`
        `);
    }

}
