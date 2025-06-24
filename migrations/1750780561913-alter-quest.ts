import { MigrationInterface, QueryRunner } from 'typeorm'

export class AlterQuest1750780561913 implements MigrationInterface {
  name = 'AlterQuest1750780561913'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE \`user_quests_tasks\`
        `)
    await queryRunner.query(`
            CREATE TABLE \`user_quest_rewards\` (
                \`user_id\` int UNSIGNED NOT NULL COMMENT 'ユーザーID',
                \`quest_mid\` char(64) NOT NULL COMMENT 'クエストMID',
                \`quest_task_mid\` char(64) NOT NULL COMMENT 'クエストタスクMID',
                \`received_free\` tinyint UNSIGNED NOT NULL COMMENT '無料枠獲得済フラグ' DEFAULT '0',
                \`received_paid\` tinyint UNSIGNED NOT NULL COMMENT '有料枠獲得済フラグ' DEFAULT '0',
                \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                \`deleted_at\` datetime(6) NULL,
                PRIMARY KEY (\`user_id\`, \`quest_mid\`, \`quest_task_mid\`)
            ) ENGINE = InnoDB COMMENT = "ユーザー:シーズンパス報酬"
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` CHANGE \`type\` \`type\` enum (
                    'townAdvancement',
                    'townRequest',
                    'idolRequest',
                    'dailyQuest'
                ) NOT NULL COMMENT 'タスク種別'
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_tasks\` CHANGE \`type\` \`type\` enum ('townAdvancement', 'townRequest', 'idolRequest') NOT NULL COMMENT 'タスク種別'
        `)
    await queryRunner.query(`
            DROP TABLE \`user_quest_rewards\`
        `)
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
        `)
  }
}
