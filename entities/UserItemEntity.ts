import { ItemGroup, ItemGroupType } from '@/database/commons/enums'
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
  @PrimaryColumn({ name: 'item_mid', type: 'varchar', length: 64, comment: 'アイテムMID' })
  itemMid!: string

  /**
   * アイテム種別
   */
  @Column({ name: 'group', type: 'enum', enum: Object.values(ItemGroup), comment: 'グループ種別' })
  group!: ItemGroupType

  /**
   * 数量
   */
  @Column({ name: 'value', type: 'mediumint', unsigned: true, comment: '数量' })
  value!: number

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date
}
