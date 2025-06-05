import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:シーズンパスクエスト
 */
@Entity({ name: 'user_quests_tasks', comment: 'ユーザー:シーズンパスクエスト' })
export class UserQuestsTaskEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * クエストMID
   */
  @PrimaryColumn({ name: 'quest_mid', type: 'char', length: 64, comment: 'クエストMID' })
  questMid!: string

  /**
   * クエストタスクMID
   */
  @PrimaryColumn({ name: 'quest_task_mid', type: 'char', length: 64, comment: 'クエストタスクMID' })
  questTaskMid!: string

  /**
   * 進捗数
   */
  @Column({ name: 'value', type: 'int', unsigned: true, default: 0, comment: '進捗数' })
  value!: number

  /**
   * 無料枠獲得済フラグ
   */
  @Column({ name: 'received_free', type: 'tinyint', unsigned: true, default: 0, comment: '無料枠獲得済フラグ' })
  receivedFree!: boolean

  /**
   * 有料枠獲得済フラグ
   */
  @Column({ name: 'received_paid', type: 'tinyint', unsigned: true, default: 0, comment: '有料枠獲得済フラグ' })
  receivedPaid!: boolean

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
