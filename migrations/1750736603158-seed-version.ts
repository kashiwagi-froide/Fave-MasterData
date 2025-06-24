import { MigrationInterface, QueryRunner } from 'typeorm'

export class SeedVersion1750736603158 implements MigrationInterface {
  name = 'SeedVersion1750736603158'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO \`versions\` (\`os\`, \`app_version\`, \`min_supported_version\`, \`force_update_start_at\`, \`asset_version\`, \`enabled\`)
            VALUES ('android', '0.1.0', '0.1.0', '2025-06-24 12:00:00', '0.1.0', '1')
            ,('ios', '0.1.0', '0.1.0', '2025-06-24 12:00:00', '0.1.0', '1');
        `)
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {}
}
