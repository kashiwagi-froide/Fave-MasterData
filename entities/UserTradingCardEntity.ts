import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:トレーディングカード
 */
@Entity({ name: 'user_trading_cards', comment: 'ユーザー:トレーディングカード' })
export class UserTradingCardEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * トレーディングカードMID
   */
  @PrimaryColumn({ name: 'trading_card_mid', type: 'varchar', length: 64, comment: 'トレーディングカードMID' })
  tradingCardMid!: string

  /**
   * スターランク
   */
  @Column({ name: 'star_rank', type: 'tinyint', unsigned: true, comment: 'スターランク' })
  starRank!: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date
}
