import { Task, TaskType } from '@/database/commons/enums'
import { TaskDeliveryItem } from '@/database/commons/schemas'
import { tsBool } from '@/database/commons/transformer'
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
   * タスク種別
   */
  @PrimaryColumn({ name: 'type', type: 'enum', enum: Object.values(Task), comment: 'タスク種別' })
  type!: TaskType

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
   * 納品タスクのアイテム情報
   */
  @Column({ name: 'deliveries', type: 'json', nullable: true, comment: '納品タスクのアイテム情報' })
  deliveries!: TaskDeliveryItem[] | null

  /**
   * 獲得済フラグ
   */
  @Column({ name: 'received', type: 'tinyint', unsigned: true, default: 0, comment: '獲得済フラグ', transformer: tsBool })
  received!: boolean

  /**
   * 並び順
   */
  @Column({ name: 'index', type: 'tinyint', unsigned: true, nullable: true, comment: '並び順' })
  index!: number | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
