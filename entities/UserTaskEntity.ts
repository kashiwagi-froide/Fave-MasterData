import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:タスク
 */
@Entity({ name: 'user_tasks', comment: 'ユーザー:タスク' })
export class UserTaskEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * タスクMID
   */
  @PrimaryColumn({ name: 'task_mid', type: 'char', length: 64, comment: 'タスクMID' })
  taskMid!: string

  /**
   * 進捗数
   */
  @Column({ name: 'value', type: 'int', unsigned: true, default: 0, comment: '進捗数' })
  value!: number

  /**
   * 獲得済フラグ
   */
  @Column({ name: 'received', type: 'tinyint', unsigned: true, default: 0, comment: '獲得済フラグ' })
  received!: boolean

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
