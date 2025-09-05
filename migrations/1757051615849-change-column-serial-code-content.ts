import { MigrationInterface, QueryRunner } from 'typeorm'

export class ChangeColumnSerialCodeContent1757051615849 implements MigrationInterface {
  name = 'ChangeColumnSerialCodeContent1757051615849'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\`
            MODIFY \`code\` varchar(11) NOT NULL COMMENT 'コード'
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`serial_code_contents\`
            MODIFY \`code\` varchar(16) NOT NULL COMMENT 'コード'
        `)
  }
}
