import { MigrationInterface, QueryRunner } from "typeorm";

export class Initialize1749097031939 implements MigrationInterface {
    name = 'Initialize1749097031939'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`versions\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`os\` enum ('android', 'ios') NOT NULL COMMENT '対象OS',
                \`app_version\` varchar(16) NOT NULL COMMENT 'アプリバージョン',
                \`min_supported_version\` varchar(16) NOT NULL COMMENT 'サポートアプリバージョン',
                \`force_update_start_at\` datetime NOT NULL COMMENT '強制アップデート適用開始日時',
                \`asset_version\` varchar(16) NOT NULL COMMENT 'アセットバンドルバージョン',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "バージョン情報"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_tasks\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`task_mid\` char(64) NOT NULL COMMENT 'タスクMID',
                \`value\` int UNSIGNED NOT NULL COMMENT '進捗数' DEFAULT '0',
                \`received\` tinyint UNSIGNED NOT NULL COMMENT '獲得済フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                PRIMARY KEY (\`user_id\`, \`task_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:タスク"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_shops\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`shop_assortment_mid\` char(64) NOT NULL COMMENT 'ショップ商品MID',
                \`bought_count\` mediumint UNSIGNED NOT NULL COMMENT '購入数' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                PRIMARY KEY (\`user_id\`, \`shop_assortment_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ショップ商品"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_received_logs\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`title\` varchar(255) NOT NULL COMMENT 'タイトル',
                \`contents\` json NOT NULL COMMENT '受け取った内容の配列',
                \`received_at\` datetime NOT NULL COMMENT '受取日時',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー：受取ログ"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_purchases\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`platform\` enum ('google', 'apple') NOT NULL COMMENT 'プラットフォーム',
                \`product_id\` varchar(128) NOT NULL COMMENT 'プラットフォームの商品ID',
                \`shop_assortment_mid\` varchar(64) NOT NULL COMMENT 'ショップ商品MID',
                \`receipt\` text NOT NULL COMMENT 'レシート情報',
                \`receipt_hash\` char(64) NOT NULL COMMENT 'レシートハッシュ値(重複チェック用)',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                UNIQUE INDEX \`IDX_b5252419b04667f9c9fd650f3a\` (\`receipt_hash\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:課金履歴"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_quests_tasks\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`quest_mid\` char(64) NOT NULL COMMENT 'クエストMID',
                \`quest_task_mid\` char(64) NOT NULL COMMENT 'クエストタスクMID',
                \`value\` int UNSIGNED NOT NULL COMMENT '進捗数' DEFAULT '0',
                \`received_free\` tinyint UNSIGNED NOT NULL COMMENT '無料枠獲得済フラグ' DEFAULT '0',
                \`received_paid\` tinyint UNSIGNED NOT NULL COMMENT '有料枠獲得済フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL COMMENT '更新日時' DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL COMMENT '削除日時',
                PRIMARY KEY (\`user_id\`, \`quest_mid\`, \`quest_task_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:シーズンパスクエスト"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_present_boxes\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`present_box_id\` int UNSIGNED NOT NULL COMMENT 'プレゼントボックスID',
                \`received_at\` datetime NULL COMMENT '受取日時',
                \`created_at\` datetime(6) NOT NULL COMMENT '作成日時' DEFAULT CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`present_box_id\`)
            ) ENGINE = InnoDB COMMENT = "プレゼントボックス"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_parties\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`index\` tinyint UNSIGNED NOT NULL COMMENT '編成index',
                \`name\` varchar(8) NOT NULL COMMENT '編成名',
                \`idols\` json NOT NULL COMMENT '編成アイドル情報の配列',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`index\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ライブ編成"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_notices\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`notice_id\` int UNSIGNED NOT NULL COMMENT 'お知らせID',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`notice_id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:お知らせ既読"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_login_bonuses\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`target_date\` date NOT NULL COMMENT 'ログイン日',
                \`login_bonus_mid\` char(64) NOT NULL COMMENT 'ログインボーナスMID',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`target_date\`, \`login_bonus_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ログインボーナス"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_lives\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`song_mid\` char(64) NOT NULL COMMENT '楽曲MID',
                \`clear_s_count\` smallint UNSIGNED NOT NULL COMMENT 'Sランククリア回数' DEFAULT '0',
                \`clear_a_count\` smallint UNSIGNED NOT NULL COMMENT 'Aランククリア回数' DEFAULT '0',
                \`clear_b_count\` smallint UNSIGNED NOT NULL COMMENT 'Bランククリア回数' DEFAULT '0',
                \`clear_c_count\` smallint UNSIGNED NOT NULL COMMENT 'Cランククリア回数' DEFAULT '0',
                \`high_score\` mediumint UNSIGNED NOT NULL COMMENT 'ハイスコア' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`song_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ライブ管理"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_items\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`item_mid\` char(64) NOT NULL COMMENT 'アイテムMID',
                \`value\` mediumint UNSIGNED NOT NULL COMMENT '数量',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`item_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:アイテム"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_idols\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`idol_mid\` char(64) NOT NULL COMMENT 'アイドルMID',
                \`exp_dance\` int UNSIGNED NOT NULL COMMENT 'Daの経験値' DEFAULT '0',
                \`exp_vocal\` int UNSIGNED NOT NULL COMMENT 'Voの経験値' DEFAULT '0',
                \`exp_performance\` int UNSIGNED NOT NULL COMMENT 'Pfの経験値' DEFAULT '0',
                \`tension_gauge\` tinyint UNSIGNED NOT NULL COMMENT 'テンションゲージ' DEFAULT '0',
                \`last_tension_up_at\` datetime NULL COMMENT '最終テンション上昇日時',
                \`fan_count\` mediumint UNSIGNED NOT NULL COMMENT 'ファン数' DEFAULT '0',
                \`real_image\` tinyint UNSIGNED NOT NULL COMMENT '実写化フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`idol_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:アイドル"
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE \`user_idols\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_items\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_lives\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_login_bonuses\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_notices\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_parties\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_present_boxes\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_quests_tasks\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_b5252419b04667f9c9fd650f3a\` ON \`user_purchases\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_purchases\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_received_logs\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_shops\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_tasks\`
        `);
        await queryRunner.query(`
            DROP TABLE \`versions\`
        `);
    }

}
