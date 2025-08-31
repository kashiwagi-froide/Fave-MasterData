import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserQuestRewardFixColumnName1756644968766 implements MigrationInterface {
  name = 'UserQuestRewardFixColumnName1756644968766'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`user_quest_rewards\` CHANGE \`quest_task_mid\` \`quest_reward_mid\` char(64) NOT NULL COMMENT 'クエスト報酬MID'
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`user_quest_rewards\` CHANGE \`quest_reward_mid\` \`quest_task_mid\` char(64) NOT NULL COMMENT 'クエストタスクMID'
    `)
  }
}
