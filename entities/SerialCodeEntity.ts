import { SerialCodeKind, SerialCodeKindType } from '@/database/commons/enums'
import { Content } from '@/database/commons/schemas'
import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * シリアルコードEntity
 */
@Entity({ name: 'serial_codes', database: process.env.DB_NAME, comment: 'シリアルコード' })
export class SerialCodeEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * 種別
   */
  @Column({ name: 'type', type: 'enum', enum: Object.values(SerialCodeKind), comment: '種別' })
  type!: SerialCodeKindType

  /**
   * シリアルコード名
   */
  @Column({ name: 'name', type: 'varchar', length: 255, comment: 'シリアルコード名' })
  name!: string

  /**
   * プレゼント内容の配列
   */
  @Column({ name: 'contents', type: 'json', comment: 'プレゼント内容の配列' })
  contents!: Content[]

  /**
   * 受取開始日時
   */
  @Column({ name: 'receivable_begin_at', type: 'datetime', comment: '受取開始日時' })
  receivableBeginAt!: Date

  /**
   * 受取終了日時
   */
  @Column({ name: 'receivable_end_at', type: 'datetime', comment: '受取終了日時' })
  receivableEndAt!: Date

  /**
   * 有効フラグ
   */
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ', transformer: tsBool })
  enabled!: boolean

  /**
   * メモ
   */
  @Column({ name: 'memo', type: 'varchar', length: 1024, nullable: true, default: null, comment: 'メモ' })
  memo!: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
