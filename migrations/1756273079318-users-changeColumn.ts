import { MigrationInterface, QueryRunner } from 'typeorm'

export class UsersChangeColumn1756273079318 implements MigrationInterface {
  name = 'UsersChangeColumn1756273079318'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_costume_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_eye_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_hair_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_accessory_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_emote_mid\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`avatar_visible\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`icon\` json NOT NULL COMMENT 'プレイヤーアイコン' AFTER \`name\`
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`icon\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_visible\` tinyint UNSIGNED NOT NULL COMMENT 'ホームアバター表示' DEFAULT '1' AFTER \`name\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_emote_mid\` varchar(64) NOT NULL COMMENT 'アバターエモートMID' AFTER \`name\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_accessory_mid\` varchar(64) NOT NULL COMMENT 'アバター装飾品MID' AFTER \`name\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_hair_mid\` varchar(64) NOT NULL COMMENT 'アバター髪MID' AFTER \`name\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_eye_mid\` varchar(64) NOT NULL COMMENT 'アバター目MID' AFTER \`name\`
        `)
    await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`avatar_costume_mid\` varchar(64) NOT NULL COMMENT 'アバター衣装MID' AFTER \`name\`
        `)
  }
}
