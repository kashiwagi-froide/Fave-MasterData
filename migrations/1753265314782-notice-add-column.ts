import { MigrationInterface, QueryRunner } from 'typeorm'

export class NoticeAddColumn1753265314782 implements MigrationInterface {
  name = 'NoticeAddColumn1753265314782'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`notices\`
            ADD \`tag\` enum ('release', 'update', 'event', 'campaign') NULL COMMENT 'タグ' AFTER \`type\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`notices\` DROP COLUMN \`tag\`
        `)
  }
}
