import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * OSの種類
 */
export const OS = {
  ANDROID: 'android',
  IOS: 'ios',
} as const
export type OSType = (typeof OS)[keyof typeof OS]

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
  @Column({ name: 'os', type: 'enum', enum: ['android', 'ios'], comment: '対象OS' })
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
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ' })
  enabled!: boolean

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt!: Date

  /**
   * 更新日時
   */
  @UpdateDateColumn({ name: 'updated_at', nullable: true, comment: '更新日時' })
  updatedAt?: Date | null

  /**
   * 削除日時
   */
  @DeleteDateColumn({ name: 'deleted_at', nullable: true, comment: '削除日時' })
  deletedAt?: Date | null
}
