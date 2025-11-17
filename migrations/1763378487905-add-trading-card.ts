import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTradingCard1763378487905 implements MigrationInterface {
    name = 'AddTradingCard1763378487905'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`user_trading_cards\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`trading_card_mid\` varchar(64) NOT NULL COMMENT 'トレーディングカードMID',
                \`star_rank\` tinyint UNSIGNED NOT NULL COMMENT 'スターランク',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`trading_card_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:トレーディングカード"
        `);
        await queryRunner.query(`
            ALTER TABLE \`home_banners\` CHANGE \`resource_id\` \`resource_id\` varchar(64) NOT NULL COMMENT 'バナー画像リソースID'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`home_banners\` CHANGE \`resource_id\` \`resource_id\` varchar(64) NOT NULL COMMENT 'バナー画像リソースMID'
        `);
        await queryRunner.query(`
            DROP TABLE \`user_trading_cards\`
        `);
    }

}
