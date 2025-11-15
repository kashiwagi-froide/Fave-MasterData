import { MigrationInterface, QueryRunner } from "typeorm";

export class AddItemsGroup1763175439484 implements MigrationInterface {
    name = 'AddItemsGroup1763175439484'

    public async up(queryRunner: QueryRunner): Promise<void> {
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

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_items\` CHANGE \`group\` \`group\` enum (
                    'material',
                    'product',
                    'rare',
                    'questPoint',
                    'exists'
                ) NOT NULL COMMENT 'グループ種別'
        `);
    }

}
