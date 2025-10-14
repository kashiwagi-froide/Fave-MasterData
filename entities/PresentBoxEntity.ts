import { Content } from '@/database/commons/schemas'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * プレゼントボックスEntity
 */
@Entity({ name: 'present_boxes', database: process.env.DB_NAME, comment: 'プレゼントボックス' })
export class PresentBoxEntity {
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
   * ユーザーID
   */
  @Index()
  @Column({ name: 'user_id', type: 'int', unsigned: true, nullable: true, comment: 'ユーザーID' })
  userId!: number | null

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
   * プレゼント内容の配列
   */
  @Column({ name: 'contents', type: 'json', comment: 'プレゼント内容の配列' })
  contents!: Content[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
