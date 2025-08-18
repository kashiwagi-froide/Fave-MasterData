import { MigrationInterface, QueryRunner } from 'typeorm'

export class UserBuildingsAddColumn1755477431500 implements MigrationInterface {
  name = 'UserBuildingsAddColumn1755477431500'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\`
            ADD \`type\` enum (
                    'liveHouse',
                    'house',
                    'market',
                    'shop',
                    'decoration',
                    'undevelopedLand'
                ) NOT NULL COMMENT '種別'
            AFTER \`building_mid\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_buildings\` DROP COLUMN \`type\`
        `)
  }
}
