import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * メンテナンスEntity
 */
@Entity({ name: 'maintenances', database: process.env.DB_NAME, comment: 'メンテナンス' })
export class MaintenanceEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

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
   * メンテナンスメッセージ
   */
  @Column({ name: 'message', type: 'varchar', length: 64, comment: 'メールアドレス' })
  message!: string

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
