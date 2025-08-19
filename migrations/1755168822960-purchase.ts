import { MigrationInterface, QueryRunner } from 'typeorm'

export class Purchase1755168822960 implements MigrationInterface {
  name = 'Purchase1755168822960'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\`
            ADD \`amount\` int UNSIGNED NOT NULL COMMENT '金額' AFTER \`shop_assortment_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\`
            ADD \`purchased_at\` datetime NOT NULL COMMENT '購入日時' AFTER \`amount\`
        `)
    await queryRunner.query(`
            CREATE INDEX \`IDX_1cb60cb6b1fa218ff157f351ac\` ON \`user_purchases\` (\`user_id\`, \`purchased_at\`)
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP INDEX \`IDX_1cb60cb6b1fa218ff157f351ac\` ON \`user_purchases\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\` DROP COLUMN \`purchased_at\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\` DROP COLUMN \`amount\`
        `)
  }
}
