import { MigrationInterface, QueryRunner } from "typeorm";

export class Initialize1749288568801 implements MigrationInterface {
    name = 'Initialize1749288568801'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`user_tasks\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`task_mid\` char(64) NOT NULL COMMENT 'タスクMID',
                \`value\` int UNSIGNED NOT NULL COMMENT '進捗数' DEFAULT '0',
                \`received\` tinyint UNSIGNED NOT NULL COMMENT '獲得済フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`task_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:タスク"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_shops\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`shop_assortment_mid\` char(64) NOT NULL COMMENT 'ショップ商品MID',
                \`bought_count\` mediumint UNSIGNED NOT NULL COMMENT '購入数' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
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
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー：受取ログ"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_quests_tasks\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`quest_mid\` char(64) NOT NULL COMMENT 'クエストMID',
                \`quest_task_mid\` char(64) NOT NULL COMMENT 'クエストタスクMID',
                \`value\` int UNSIGNED NOT NULL COMMENT '進捗数' DEFAULT '0',
                \`received_free\` tinyint UNSIGNED NOT NULL COMMENT '無料枠獲得済フラグ' DEFAULT '0',
                \`received_paid\` tinyint UNSIGNED NOT NULL COMMENT '有料枠獲得済フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`quest_mid\`, \`quest_task_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:シーズンパスクエスト"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_present_boxes\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`present_box_id\` int UNSIGNED NOT NULL COMMENT 'プレゼントボックスID',
                \`received_at\` datetime NULL COMMENT '受取日時',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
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
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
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
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`song_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ライブ管理"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_items\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`item_mid\` char(64) NOT NULL COMMENT 'アイテムMID',
                \`value\` mediumint UNSIGNED NOT NULL COMMENT '数量',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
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
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`idol_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:アイドル"
        `);
        await queryRunner.query(`
            CREATE TABLE \`user_buildings\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`building_mid\` varchar(64) NOT NULL COMMENT '建物MID',
                \`position_x\` smallint UNSIGNED NOT NULL COMMENT '配置X座標',
                \`position_y\` smallint UNSIGNED NOT NULL COMMENT '配置Y座標',
                \`level\` tinyint UNSIGNED NOT NULL COMMENT '建物Lv(0=建設中)',
                \`order_slot_level\` tinyint UNSIGNED NOT NULL COMMENT '発注スロット拡張Lv(有償)' DEFAULT '0',
                \`finish_at\` datetime NOT NULL COMMENT '建設完了日時',
                \`completed\` tinyint UNSIGNED NOT NULL COMMENT '完成フラグ' DEFAULT '0',
                \`stored\` tinyint UNSIGNED NOT NULL COMMENT '収納フラグ' DEFAULT '0',
                \`favorite\` tinyint UNSIGNED NOT NULL COMMENT 'お気に入りフラグ' DEFAULT '0',
                \`disposed_at\` datetime NULL COMMENT '破棄日時',
                \`production_lines\` json NOT NULL COMMENT '生産ラインの配列',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                INDEX \`IDX_d904ee327fc667b3068b4b731e\` (\`user_id\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:建物管理"
        `);
        await queryRunner.query(`
            CREATE TABLE \`shops\` (
                \`shop_mid\` char(64) NOT NULL COMMENT 'ショップMID',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`shop_mid\`)
            ) ENGINE = InnoDB COMMENT = "ショップ情報"
        `);
        await queryRunner.query(`
            CREATE TABLE \`present_boxes\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`title\` varchar(255) NOT NULL COMMENT 'タイトル',
                \`receivable_begin_at\` datetime NOT NULL COMMENT '受取開始日時',
                \`receivable_end_at\` datetime NOT NULL COMMENT '受取終了日時',
                \`contents\` json NOT NULL COMMENT 'プレゼント内容の配列',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "プレゼントボックス"
        `);
        await queryRunner.query(`
            CREATE TABLE \`maintenances\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`begin_at\` datetime NOT NULL COMMENT '開始日時',
                \`end_at\` datetime NOT NULL COMMENT '終了日時',
                \`message\` varchar(64) NOT NULL COMMENT 'メールアドレス',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "メンテナンス"
        `);
        await queryRunner.query(`
            CREATE TABLE \`contacts\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`email\` varchar(64) NOT NULL COMMENT 'メールアドレス',
                \`body\` text NOT NULL COMMENT 'お問い合わせ内容',
                \`reply_body\` text NULL COMMENT '返信内容',
                \`reply_administrator_id\` int UNSIGNED NULL COMMENT '返信した管理者ID',
                \`reply_at\` datetime NULL COMMENT '返信日時',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                INDEX \`IDX_af0a71ac1879b584f255c49c99\` (\`user_id\`),
                INDEX \`IDX_49e9837115d8182e9070172ef5\` (\`reply_administrator_id\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "お問い合わせ"
        `);
        await queryRunner.query(`
            CREATE TABLE \`administrator_roles\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`name\` varchar(32) NOT NULL COMMENT '役割名',
                \`permissions\` json NOT NULL COMMENT '権限Key(システム定義)の配列',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "管理ツール役割"
        `);
        await queryRunner.query(`
            CREATE TABLE \`administrators\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`role_id\` int UNSIGNED NOT NULL COMMENT '管理ツール役割ID',
                \`email\` varchar(64) NOT NULL COMMENT 'ログインメールアドレス',
                \`password\` varchar(255) NOT NULL COMMENT 'ログインパスワードハッシュ',
                \`name\` varchar(32) NOT NULL COMMENT '管理者名',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                INDEX \`IDX_852372044f67b6fd12ce95bd5f\` (\`role_id\`),
                UNIQUE INDEX \`IDX_4ee5216a00cb99b2dede98509c\` (\`email\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "管理者"
        `);
        await queryRunner.query(`
            CREATE TABLE \`versions\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`os\` enum ('android', 'ios') NOT NULL COMMENT '対象OS',
                \`app_version\` varchar(16) NOT NULL COMMENT 'アプリバージョン',
                \`min_supported_version\` varchar(16) NOT NULL COMMENT 'サポートアプリバージョン',
                \`force_update_start_at\` datetime NOT NULL COMMENT '強制アップデート適用開始日時',
                \`asset_version\` varchar(16) NOT NULL COMMENT 'アセットバンドルバージョン',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "バージョン情報"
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
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                UNIQUE INDEX \`IDX_b5252419b04667f9c9fd650f3a\` (\`receipt_hash\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:課金履歴"
        `);
        await queryRunner.query(`
            CREATE TABLE \`users\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`uid\` char(64) NOT NULL COMMENT 'ゲームユーザーID',
                \`name\` varchar(8) NOT NULL COMMENT 'ユーザー名',
                \`avatar_costume_mid\` varchar(64) NOT NULL COMMENT 'アバター衣装MID',
                \`avatar_eye_mid\` varchar(64) NOT NULL COMMENT 'アバター目MID',
                \`avatar_hair_mid\` varchar(64) NOT NULL COMMENT 'アバター髪MID',
                \`avatar_accessory_mid\` varchar(64) NOT NULL COMMENT 'アバター装飾品MID',
                \`avatar_emote_mid\` varchar(64) NOT NULL COMMENT 'アバターエモートMID',
                \`avatar_visible\` tinyint UNSIGNED NOT NULL COMMENT 'ホームアバター表示' DEFAULT '1',
                \`background_mid\` varchar(64) NOT NULL COMMENT '背景MID',
                \`home_idols\` json NOT NULL COMMENT 'ホーム編成アイドルの配列',
                \`coin\` int UNSIGNED NOT NULL COMMENT '所持コイン' DEFAULT '0',
                \`cash_free\` int UNSIGNED NOT NULL COMMENT '所持キャッシュ(無料)' DEFAULT '0',
                \`cash_paid_apple\` int UNSIGNED NOT NULL COMMENT '所持キャッシュ(有料)Apple' DEFAULT '0',
                \`cash_paid_google\` int UNSIGNED NOT NULL COMMENT '所持キャッシュ(有料)Google' DEFAULT '0',
                \`exp\` int UNSIGNED NOT NULL COMMENT '経験値' DEFAULT '0',
                \`item_box_level\` tinyint UNSIGNED NOT NULL COMMENT 'アイテムボックスLv' DEFAULT '0',
                \`popup_time_sale\` json NULL COMMENT '突発タイムセール',
                \`tutorial\` tinyint UNSIGNED NOT NULL COMMENT 'チュートリアル状況' DEFAULT '0',
                \`login_total\` smallint UNSIGNED NOT NULL COMMENT 'ログイン総数' DEFAULT '0',
                \`login_streak\` smallint UNSIGNED NOT NULL COMMENT 'ログイン連続数' DEFAULT '0',
                \`agreed_at\` datetime NULL COMMENT '利用規約同意日時',
                \`birthday\` date NOT NULL COMMENT '生年月日',
                \`status\` enum ('active', 'ban') NOT NULL COMMENT '状態',
                \`memo\` varchar(255) NULL COMMENT 'ユーザー状態メモ',
                \`options\` json NOT NULL COMMENT 'オプション',
                \`live_options\` json NOT NULL COMMENT 'ライブオプション',
                \`current_live\` json NULL COMMENT '現在挑戦中のライブ情報',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                UNIQUE INDEX \`IDX_6e20ce1edf0678a09f1963f958\` (\`uid\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー"
        `);
        await queryRunner.query(`
            CREATE TABLE \`notices\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`title\` varchar(255) NOT NULL COMMENT 'タイトル',
                \`body\` text NOT NULL COMMENT 'タイトル',
                \`type\` enum ('update', 'campaign', 'issue') NOT NULL COMMENT '種別',
                \`banner_image_mid\` varchar(64) NULL COMMENT 'バナーMID',
                \`begin_at\` datetime NOT NULL COMMENT '開始日時',
                \`end_at\` datetime NOT NULL COMMENT '終了日時',
                \`added_at\` datetime NULL COMMENT '追記日時',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`home_display\` tinyint UNSIGNED NOT NULL COMMENT 'ホームバナーに表示するか' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "お知らせ"
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE \`notices\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_6e20ce1edf0678a09f1963f958\` ON \`users\`
        `);
        await queryRunner.query(`
            DROP TABLE \`users\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_b5252419b04667f9c9fd650f3a\` ON \`user_purchases\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_purchases\`
        `);
        await queryRunner.query(`
            DROP TABLE \`versions\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_4ee5216a00cb99b2dede98509c\` ON \`administrators\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_852372044f67b6fd12ce95bd5f\` ON \`administrators\`
        `);
        await queryRunner.query(`
            DROP TABLE \`administrators\`
        `);
        await queryRunner.query(`
            DROP TABLE \`administrator_roles\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_49e9837115d8182e9070172ef5\` ON \`contacts\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_af0a71ac1879b584f255c49c99\` ON \`contacts\`
        `);
        await queryRunner.query(`
            DROP TABLE \`contacts\`
        `);
        await queryRunner.query(`
            DROP TABLE \`maintenances\`
        `);
        await queryRunner.query(`
            DROP TABLE \`present_boxes\`
        `);
        await queryRunner.query(`
            DROP TABLE \`shops\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_d904ee327fc667b3068b4b731e\` ON \`user_buildings\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_buildings\`
        `);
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
            DROP TABLE \`user_received_logs\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_shops\`
        `);
        await queryRunner.query(`
            DROP TABLE \`user_tasks\`
        `);
    }

}
