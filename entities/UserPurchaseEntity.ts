import { Platform, PlatformType } from '@/database/commons/enums'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:課金履歴
 */
@Entity({ name: 'user_purchases', comment: 'ユーザー:課金履歴' })
@Index(['userId', 'purchasedAt'])
export class UserPurchaseEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ユーザーID
   */
  @Column({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * プラットフォーム
   */
  @Column({ name: 'platform', type: 'enum', enum: Object.values(Platform), comment: 'プラットフォーム' })
  platform!: PlatformType

  /**
   * プラットフォームの商品ID
   */
  @Column({ name: 'product_id', type: 'varchar', length: 128, comment: 'プラットフォームの商品ID' })
  productId!: string

  /**
   * ショップ商品MID
   */
  @Column({ name: 'shop_assortment_mid', type: 'varchar', length: 64, comment: 'ショップ商品MID' })
  shopAssortmentMid!: string

  /**
   * 金額
   */
  @Column({ name: 'amount', type: 'int', unsigned: true, comment: '金額' })
  amount!: number

  /**
   * 購入日時
   */
  @Column({ name: 'purchased_at', type: 'datetime', comment: '購入日時' })
  purchasedAt!: Date

  /**
   * レシート情報
   */
  @Column({ name: 'receipt', type: 'text', comment: 'レシート情報' })
  receipt!: string

  /**
   * レシートハッシュ値(重複チェック用)
   */
  @Column({ name: 'receipt_hash', type: 'char', length: 64, unique: true, comment: 'レシートハッシュ値(重複チェック用)' })
  receiptHash!: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
