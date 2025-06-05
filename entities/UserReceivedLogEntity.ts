import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm'

/**
 * 受け取った報酬
 */
export interface Content {
  type: number
  sourceId: string
  value: number
}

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

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt!: Date

  /**
   * 削除日時
   */
  @DeleteDateColumn({ name: 'deleted_at', nullable: true, comment: '削除日時' })
  deletedAt?: Date | null
}
