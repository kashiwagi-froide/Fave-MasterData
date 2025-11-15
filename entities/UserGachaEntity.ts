import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:ガチャ購入
 */
@Entity({ name: 'user_gachas', comment: 'ユーザー:ガチャ購入' })
export class UserGachaEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * ガチャMID
   */
  @PrimaryColumn({ name: 'gacha_mid', type: 'varchar', length: 64, comment: 'ガチャMID' })
  gachaMid!: string

  /**
   * ガチャ価格MID
   */
  @PrimaryColumn({ name: 'gacha_price_mid', type: 'varchar', length: 64, comment: 'ガチャ価格MID' })
  gachaPriceMid!: string

  /**
   * 購入数
   */
  @Column({ name: 'bought_count', type: 'mediumint', unsigned: true, default: 0, comment: '購入数' })
  boughtCount!: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date
}
