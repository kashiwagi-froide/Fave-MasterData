import { MigrationInterface, QueryRunner } from 'typeorm'

export class ChangeColumnUserPurchase1757152934992 implements MigrationInterface {
  name = 'ChangeColumnUserPurchase1757152934992'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP INDEX \`IDX_b5252419b04667f9c9fd650f3a\` ON \`user_purchases\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\` DROP COLUMN \`receipt_hash\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\`
            ADD \`transaction_id\` varchar(255) NOT NULL COMMENT 'Transaction ID' AFTER \`receipt\`
        `)
    await queryRunner.query(`
            CREATE UNIQUE INDEX \`IDX_81e311ad58c8bdd3b7a4c68c36\` ON \`user_purchases\` (\`platform\`, \`transaction_id\`)
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\`
            ADD \`google_order_id\` varchar(255) NULL COMMENT 'Googleのorder id' AFTER \`transaction_id\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\` DROP COLUMN \`google_order_id\`
        `)
    await queryRunner.query(`
            DROP INDEX \`IDX_81e311ad58c8bdd3b7a4c68c36\` ON \`user_purchases\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\` DROP COLUMN \`transaction_id\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_purchases\`
            ADD \`receipt_hash\` char(64) NOT NULL COMMENT 'レシートハッシュ値(重複チェック用)'
        `)
    await queryRunner.query(`
            CREATE UNIQUE INDEX \`IDX_b5252419b04667f9c9fd650f3a\` ON \`user_purchases\` (\`receipt_hash\`)
        `)
  }
}
