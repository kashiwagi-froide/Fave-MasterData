import { GachaResult } from '@/database/commons/schemas'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:ガチャ履歴
 */
@Entity({ name: 'user_gacha_histories', comment: 'ユーザー:ガチャ履歴' })
export class UserGachaHistoryEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ユーザーID
   */
  @Index()
  @Column({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * ガチャMID
   */
  @Column({ name: 'gacha_mid', type: 'varchar', length: 64, comment: 'ガチャMID' })
  gachaMid!: string

  /**
   * ガチャ価格MID
   */
  @Column({ name: 'gacha_price_mid', type: 'varchar', length: 64, comment: 'ガチャ価格MID' })
  gachaPriceMid!: string

  /**
   * ガチャ価格資源MID
   */
  @Column({ name: 'gacha_price_cost_mid', type: 'varchar', length: 64, comment: 'ガチャ価格資源MID' })
  gachaPriceCostMid!: string

  /**
   * 購入日時
   */
  @Index()
  @Column({ name: 'purchased_at', type: 'datetime', comment: '購入日時' })
  purchasedAt!: Date

  /**
   * ガチャ結果
   */
  @Column({ name: 'result', type: 'json', comment: 'ガチャ結果' })
  result!: GachaResult[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
