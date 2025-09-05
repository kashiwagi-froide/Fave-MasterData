import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddColumnUserSerialCode1757057224606 implements MigrationInterface {
  name = 'AddColumnUserSerialCode1757057224606'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\`
            ADD \`serial_code_content_id\` int UNSIGNED NOT NULL COMMENT 'シリアルコード：コードID' AFTER \`user_id\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` DROP PRIMARY KEY
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\`
            ADD PRIMARY KEY (\`user_id\`, \`serial_code_content_id\`)
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` CHANGE \`serial_code_id\` \`serial_code_id\` int UNSIGNED NOT NULL COMMENT 'シリアルコードID'
        `)
    await queryRunner.query(`
            CREATE INDEX \`IDX_0f108f602e118da9951c3a5211\` ON \`user_serial_codes\` (\`serial_code_id\`)
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP INDEX \`IDX_0f108f602e118da9951c3a5211\` ON \`user_serial_codes\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` DROP PRIMARY KEY
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` CHANGE \`serial_code_id\` \`serial_code_id\` int UNSIGNED NOT NULL COMMENT 'シリアルコード：コードID'
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` DROP PRIMARY KEY
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\`
            ADD PRIMARY KEY (\`user_id\`, \`serial_code_id\`)
        `)
    await queryRunner.query(`
            ALTER TABLE \`user_serial_codes\` DROP COLUMN \`serial_code_content_id\`
        `)
  }
}
