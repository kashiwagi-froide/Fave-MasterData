import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ショップ情報Entity
 */
@Entity({ name: 'shops', database: process.env.DB_NAME, comment: 'ショップ情報' })
export class ShopEntity {
  /**
   * ショップMID
   */
  @PrimaryColumn({ name: 'shop_mid', type: 'varchar', length: 64, comment: 'ショップMID' })
  shopMid!: string

  /**
   * 有効フラグ
   */
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ', transformer: tsBool })
  enabled!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date
}
