import { MigrationInterface, QueryRunner } from 'typeorm'

export class Gacha1763198629256 implements MigrationInterface {
  name = 'Gacha1763198629256'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE \`user_gacha_histories\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`gacha_mid\` varchar(64) NOT NULL COMMENT 'ガチャMID',
                \`gacha_price_mid\` varchar(64) NOT NULL COMMENT 'ガチャ価格MID',
                \`gacha_price_cost_mid\` varchar(64) NOT NULL COMMENT 'ガチャ価格資源MID',
                \`purchased_at\` datetime NOT NULL COMMENT '購入日時',
                \`result\` json NOT NULL COMMENT 'ガチャ結果',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                INDEX \`IDX_b2a24ec3bb8a76ecd3ee2868d9\` (\`user_id\`),
                INDEX \`IDX_79b04f2328a06f66ae6675f2a7\` (\`purchased_at\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ガチャ履歴"
        `)
    await queryRunner.query(`
            CREATE TABLE \`user_gachas\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`gacha_mid\` varchar(64) NOT NULL COMMENT 'ガチャMID',
                \`gacha_price_mid\` varchar(64) NOT NULL COMMENT 'ガチャ価格MID',
                \`bought_count\` mediumint UNSIGNED NOT NULL COMMENT '購入数' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`user_id\`, \`gacha_mid\`, \`gacha_price_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:ガチャ購入"
        `)
    await queryRunner.query(`
            CREATE TABLE \`home_banners\` (
                \`id\` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
                \`resource_id\` varchar(64) NOT NULL COMMENT 'バナー画像リソースMID',
                \`type\` enum ('notice', 'shop', 'gacha') NOT NULL COMMENT '遷移先種別',
                \`target_id\` varchar(64) NOT NULL COMMENT '遷移先ID',
                \`begin_date\` datetime NOT NULL COMMENT '掲載開始日時',
                \`end_date\` datetime NOT NULL COMMENT '掲載終了日時',
                \`sort_number\` smallint UNSIGNED NOT NULL COMMENT '並び順(昇順)',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB COMMENT = "ホームバナー"
        `)
    await queryRunner.query(`
            CREATE TABLE \`gachas\` (
                \`gacha_mid\` varchar(64) NOT NULL COMMENT 'ガチャMID',
                \`enabled\` tinyint UNSIGNED NOT NULL COMMENT '有効フラグ',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`gacha_mid\`)
            ) ENGINE = InnoDB COMMENT = "ガチャ情報"
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_shops\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_parties\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_login_bonuses\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` DROP COLUMN \`deleted_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\` CHANGE COLUMN \`banner_image_mid\` \`resource_id\` VARCHAR(64) NULL DEFAULT NULL COMMENT 'バナー画像リソースID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\` DROP COLUMN \`home_display\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_shops\` CHANGE COLUMN \`shop_assortment_mid\` \`shop_assortment_mid\` VARCHAR(64) NOT NULL COMMENT 'ショップ商品MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_login_bonuses\` CHANGE COLUMN \`login_bonus_mid\` \`login_bonus_mid\` VARCHAR(64) NOT NULL COMMENT 'ログインボーナスMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_lives\` CHANGE COLUMN \`song_mid\` \`song_mid\` VARCHAR(64) NOT NULL COMMENT '楽曲MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_items\` CHANGE COLUMN \`item_mid\` \`item_mid\` VARCHAR(64) NOT NULL COMMENT 'アイテムMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE COLUMN \`uid\` \`uid\` CHAR(36) NOT NULL COMMENT 'ゲームユーザーID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` CHANGE COLUMN \`task_mid\` \`task_mid\` VARCHAR(64) NOT NULL COMMENT 'タスクMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` CHANGE COLUMN \`quest_mid\` \`quest_mid\` VARCHAR(64) NOT NULL COMMENT 'クエストMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` CHANGE COLUMN \`quest_reward_mid\` \`quest_reward_mid\` VARCHAR(64) NOT NULL COMMENT 'クエスト報酬MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` CHANGE COLUMN \`idol_mid\` \`idol_mid\` VARCHAR(64) NOT NULL COMMENT 'アイドルMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` CHANGE COLUMN \`request_present_item_mid\` \`request_present_item_mid\` VARCHAR(64) NULL COMMENT '要求プレゼントアイテムMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`shops\` CHANGE COLUMN \`shop_mid\` \`shop_mid\` VARCHAR(64) NOT NULL COMMENT 'ショップMID'
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`shops\` CHANGE COLUMN \`shop_mid\` \`shop_mid\` CHAR(64) NOT NULL COMMENT 'ショップMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` CHANGE COLUMN \`request_present_item_mid\` \`request_present_item_mid\` CHAR(64) NULL COMMENT '要求プレゼントアイテムMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\` CHANGE COLUMN \`idol_mid\` \`idol_mid\` CHAR(64) NOT NULL COMMENT 'アイドルMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` CHANGE COLUMN \`quest_reward_mid\` \`quest_reward_mid\` CHAR(64) NOT NULL COMMENT 'クエスト報酬MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` CHANGE COLUMN \`quest_mid\` \`quest_mid\` CHAR(64) NOT NULL COMMENT 'クエストMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` CHANGE COLUMN \`task_mid\` \`task_mid\` CHAR(64) NOT NULL COMMENT 'タスクMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` CHANGE COLUMN \`uid\` \`uid\` CHAR(64) NOT NULL COMMENT 'ゲームユーザーID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_items\` CHANGE COLUMN \`item_mid\` \`item_mid\` CHAR(64) NOT NULL COMMENT 'アイテムMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_lives\` CHANGE COLUMN \`song_mid\` \`song_mid\` CHAR(64) NOT NULL COMMENT '楽曲MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_login_bonuses\` CHANGE COLUMN \`login_bonus_mid\` \`login_bonus_mid\` CHAR(64) NOT NULL COMMENT 'ログインボーナスMID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_shops\` CHANGE COLUMN \`shop_assortment_mid\` \`shop_assortment_mid\` CHAR(64) NOT NULL COMMENT 'ショップ商品MID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\`
            ADD \`home_display\` tinyint UNSIGNED NOT NULL COMMENT 'ホームバナーに表示するか'
        `)
    await queryRunner.query(`
            ALTER TABLE \`notices\` CHANGE COLUMN \`resource_id\` \`banner_image_mid\` VARCHAR(64) NULL DEFAULT NULL COMMENT 'バナーリソースID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_idols\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_login_bonuses\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_parties\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_shops\`
            ADD \`deleted_at\` datetime(6) NULL
        `)
    await queryRunner.query(`
            DROP TABLE \`gachas\`
        `)
    await queryRunner.query(`
            DROP TABLE \`home_banners\`
        `)
    await queryRunner.query(`
            DROP TABLE \`user_gachas\`
        `)
    await queryRunner.query(`
            DROP INDEX \`IDX_79b04f2328a06f66ae6675f2a7\` ON \`user_gacha_histories\`
        `)
    await queryRunner.query(`
            DROP INDEX \`IDX_b2a24ec3bb8a76ecd3ee2868d9\` ON \`user_gacha_histories\`
        `)
    await queryRunner.query(`
            DROP TABLE \`user_gacha_histories\`
        `)
  }
}
