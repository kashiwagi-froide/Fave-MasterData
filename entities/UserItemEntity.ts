import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:アイテム
 */
@Entity({ name: 'user_items', comment: 'ユーザー:アイテム' })
export class UserItemEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * アイテムMID
   */
  @PrimaryColumn({ name: 'item_mid', type: 'char', length: 64, comment: 'アイテムMID' })
  itemMid!: string

  /**
   * 数量
   */
  @Column({ name: 'value', type: 'mediumint', unsigned: true, comment: '数量' })
  value!: number

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  /**
   * 更新日時
   */
  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt?: Date | null
}
