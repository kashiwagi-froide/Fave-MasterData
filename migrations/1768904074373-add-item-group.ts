import { MigrationInterface, QueryRunner } from "typeorm";

export class AddItemGroup1768904074373 implements MigrationInterface {
    name = 'AddItemGroup1768904074373'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_items\` CHANGE \`group\` \`group\` enum (
                    'material',
                    'product',
                    'rare',
                    'questPoint',
                    'exists',
                    'gachaTicket',
                    'gachaPoint',
                    'event'
                ) NOT NULL COMMENT 'グループ種別'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_items\` CHANGE \`group\` \`group\` enum (
                    'material',
                    'product',
                    'rare',
                    'questPoint',
                    'exists',
                    'gachaTicket',
                    'gachaPoint'
                ) NOT NULL COMMENT 'グループ種別'
        `);
    }

}
