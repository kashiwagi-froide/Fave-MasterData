import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * プラットフォーム
 */
export const Platform = {
  GOOGLE: 'google',
  APPLE: 'apple',
} as const
export type PlatformType = (typeof Platform)[keyof typeof Platform]

/**
 * ユーザー:課金履歴
 */
@Entity({ name: 'user_purchases', comment: 'ユーザー:課金履歴' })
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
  @Column({ name: 'platform', type: 'enum', enum: ['google', 'apple'], comment: 'プラットフォーム' })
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
   * レシート情報
   */
  @Column({ name: 'receipt', type: 'text', comment: 'レシート情報' })
  receipt!: string

  /**
   * レシートハッシュ値(重複チェック用)
   */
  @Column({ name: 'receipt_hash', type: 'char', length: 64, unique: true, comment: 'レシートハッシュ値(重複チェック用)' })
  receiptHash!: string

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
