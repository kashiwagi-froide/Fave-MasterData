import { NoticeKind, NoticeKindType, NoticeTagKind, NoticeTagKindType } from '@/database/commons/enums'
import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * お知らせEntity
 */
@Entity({ name: 'notices', database: process.env.DB_NAME, comment: 'お知らせ' })
export class NoticeEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * タイトル
   */
  @Column({ name: 'title', type: 'varchar', length: 255, comment: 'タイトル' })
  title!: string

  /**
   * 本文
   */
  @Column({ name: 'body', type: 'text', comment: 'タイトル' })
  body!: string

  /**
   * 種別
   */
  @Column({ name: 'type', type: 'enum', enum: Object.values(NoticeKind), comment: '種別' })
  type!: NoticeKindType

  /**
   * タグ
   */
  @Column({ name: 'tag', type: 'enum', enum: Object.values(NoticeTagKind), nullable: true, default: null, comment: 'タグ' })
  tag!: NoticeTagKindType | null

  /**
   * バナーMID
   */
  @Column({ name: 'banner_image_mid', type: 'varchar', length: 64, nullable: true, default: null, comment: 'バナーMID' })
  bannerImageMid!: string | null

  /**
   * 開始日時
   */
  @Column({ name: 'begin_at', type: 'datetime', comment: '開始日時' })
  beginAt!: Date

  /**
   * 終了日時
   */
  @Column({ name: 'end_at', type: 'datetime', comment: '終了日時' })
  endAt!: Date

  /**
   * 追記日時
   */
  @Column({ name: 'added_at', type: 'datetime', nullable: true, default: null, comment: '追記日時' })
  addedAt!: Date | null

  /**
   * 有効フラグ
   */
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ', transformer: tsBool })
  enabled!: boolean

  /**
   * ホームバナーに表示するか
   */
  @Column({ name: 'home_display', type: 'tinyint', unsigned: true, default: 0, comment: 'ホームバナーに表示するか', transformer: tsBool })
  homeDisplay!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
