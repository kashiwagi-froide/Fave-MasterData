import { BannerKind, BannerKindType } from '@/database/commons/enums'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * ホームバナーEntity
 */
@Entity({ name: 'home_banners', database: process.env.DB_NAME, comment: 'ホームバナー' })
export class HomeBannerEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * バナー画像リソースMID
   */
  @Column({ name: 'resource_id', type: 'varchar', length: 64, comment: 'バナー画像リソースMID' })
  resourceId!: string

  /**
   * 遷移先種別
   */
  @Column({ name: 'type', type: 'enum', enum: Object.values(BannerKind), comment: '遷移先種別' })
  type!: BannerKindType

  /**
   * 遷移先ID
   */
  @Column({ name: 'target_id', type: 'varchar', length: 64, comment: '遷移先ID' })
  targetId!: number

  /**
   * 掲載開始日時
   */
  @Column({ name: 'begin_date', type: 'datetime', comment: '掲載開始日時' })
  beginDate!: Date

  /**
   * 掲載終了日時
   */
  @Column({ name: 'end_date', type: 'datetime', comment: '掲載終了日時' })
  endDate!: Date

  /**
   * 並び順(昇順)
   */
  @Column({ name: 'sort_number', type: 'smallint', unsigned: true, comment: '並び順(昇順)' })
  sortNumber!: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
