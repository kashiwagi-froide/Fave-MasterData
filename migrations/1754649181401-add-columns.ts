import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddColumns1754649181401 implements MigrationInterface {
  name = 'AddColumns1754649181401'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` DROP COLUMN \`received_paid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`visiting_mascots\` json NOT NULL COMMENT '抽選されたタウンのマスコット' AFTER \`memo\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`last_visited_mascot_at\` datetime NULL COMMENT 'マスコット最終訪問日時' AFTER \`visiting_mascots\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_items\`
            ADD \`group\` enum (
                    'material',
                    'product',
                    'rare',
                    'questPoint',
                    'exists'
                ) NOT NULL COMMENT 'グループ種別' AFTER \`item_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\`
            ADD \`received_paid_silver\` tinyint UNSIGNED NOT NULL COMMENT '有料枠(シルバー)獲得済フラグ' DEFAULT '0' AFTER \`received_free\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\`
            ADD \`received_paid_gold\` tinyint UNSIGNED NOT NULL COMMENT '有料枠(ゴールド)獲得済フラグ' DEFAULT '0' AFTER \`received_paid_silver\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` DROP COLUMN \`received_paid_gold\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\` DROP COLUMN \`received_paid_silver\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_items\` DROP COLUMN \`group\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`last_visited_mascot_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`visiting_mascots\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_quest_rewards\`
            ADD \`received_paid\` tinyint UNSIGNED NOT NULL COMMENT '有料枠獲得済フラグ' DEFAULT '0'
        `)
  }
}
