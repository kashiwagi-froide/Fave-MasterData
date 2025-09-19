import { MigrationInterface, QueryRunner } from "typeorm";

export class AddBuildngTypeUntouchable1758274481272 implements MigrationInterface {
    name = 'AddBuildngTypeUntouchable1758274481272'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`type\` \`type\` enum (
                    'liveHouse',
                    'house',
                    'market',
                    'shop',
                    'decoration',
                    'undevelopedLand',
                    'untouchable'
                ) NOT NULL COMMENT '種別'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`user_buildings\` CHANGE \`type\` \`type\` enum (
                    'liveHouse',
                    'house',
                    'market',
                    'shop',
                    'decoration',
                    'undevelopedLand'
                ) NOT NULL COMMENT '種別'
        `);
    }

}
