import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:シーズンパス報酬
 */
@Entity({ name: 'user_quest_rewards', comment: 'ユーザー:シーズンパス報酬' })
export class UserQuestRewardEntity {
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
   * クエスト報酬MID
   */
  @PrimaryColumn({ name: 'quest_reward_mid', type: 'char', length: 64, comment: 'クエスト報酬MID' })
  questRewardMid!: string

  /**
   * 無料枠獲得済フラグ
   */
  @Column({ name: 'received_free', type: 'tinyint', unsigned: true, default: 0, comment: '無料枠獲得済フラグ', transformer: tsBool })
  receivedFree!: boolean

  /**
   * 有料枠(シルバー)獲得済フラグ
   */
  @Column({ name: 'received_paid_silver', type: 'tinyint', unsigned: true, default: 0, comment: '有料枠(シルバー)獲得済フラグ', transformer: tsBool })
  receivedPaidSilver!: boolean

  /**
   * 有料枠(ゴールド)獲得済フラグ
   */
  @Column({ name: 'received_paid_gold', type: 'tinyint', unsigned: true, default: 0, comment: '有料枠(ゴールド)獲得済フラグ', transformer: tsBool })
  receivedPaidGold!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
