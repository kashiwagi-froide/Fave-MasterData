import { Content } from '@/database/commons/schemas'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm'

/**
 * ユーザー：受取ログ
 */
@Entity({ name: 'user_received_logs', comment: 'ユーザー：受取ログ' })
export class UserReceivedLogEntity {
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
   * タイトル
   */
  @Column({ name: 'title', type: 'varchar', length: 255, comment: 'タイトル' })
  title!: string

  /**
   * 受け取った内容の配列
   */
  @Column({ name: 'contents', type: 'json', comment: '受け取った内容の配列' })
  contents!: Content[]

  /**
   * 受取日時
   */
  @Column({ name: 'received_at', type: 'datetime', comment: '受取日時' })
  receivedAt!: Date

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
