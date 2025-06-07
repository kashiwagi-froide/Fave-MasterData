import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:ショップ商品
 */
@Entity({ name: 'user_shops', comment: 'ユーザー:ショップ商品' })
export class UserShopEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * ショップ商品MID
   */
  @PrimaryColumn({ name: 'shop_assortment_mid', type: 'char', length: 64, comment: 'ショップ商品MID' })
  shopAssortmentMid!: string

  /**
   * 購入数
   */
  @Column({ name: 'bought_count', type: 'mediumint', unsigned: true, default: 0, comment: '購入数' })
  boughtCount!: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
