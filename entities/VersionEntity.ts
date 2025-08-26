import { OS, OSType } from '@/database/commons/enums'
import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * バージョン情報
 */
@Entity({ name: 'versions', comment: 'バージョン情報' })
export class VersionEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * 対象OS
   */
  @Column({ name: 'os', type: 'enum', enum: Object.values(OS), comment: '対象OS' })
  os!: OSType

  /**
   * アプリバージョン
   */
  @Column({ name: 'app_version', type: 'varchar', length: 16, comment: 'アプリバージョン' })
  appVersion!: string

  /**
   * サポートアプリバージョン
   */
  @Column({ name: 'min_supported_version', type: 'varchar', length: 16, comment: 'サポートアプリバージョン' })
  minSupportedVersion!: string

  /**
   * 強制アップデート適用開始日時
   */
  @Column({ name: 'force_update_start_at', type: 'datetime', comment: '強制アップデート適用開始日時' })
  forceUpdateStartAt!: Date

  /**
   * アセットバンドルバージョン
   */
  @Column({ name: 'asset_version', type: 'varchar', length: 16, comment: 'アセットバンドルバージョン' })
  assetVersion!: string

  /**
   * 有効フラグ
   */
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ', transformer: tsBool })
  enabled!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
