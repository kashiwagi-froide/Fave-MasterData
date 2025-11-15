import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ガチャ情報Entity
 */
@Entity({ name: 'gachas', database: process.env.DB_NAME, comment: 'ガチャ情報' })
export class GachaEntity {
  /**
   * ショップMID
   */
  @PrimaryColumn({ name: 'gacha_mid', type: 'varchar', length: 64, comment: 'ガチャMID' })
  gachaMid!: string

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
