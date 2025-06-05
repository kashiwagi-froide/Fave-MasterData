import { Column, CreateDateColumn, Entity, PrimaryColumn } from 'typeorm'

/**
 * プレゼントボックス
 */
@Entity({ name: 'user_present_boxes', comment: 'プレゼントボックス' })
export class UserPresentBoxEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * プレゼントボックスID
   */
  @PrimaryColumn({ name: 'present_box_id', type: 'int', unsigned: true, comment: 'プレゼントボックスID' })
  presentBoxId!: number

  /**
   * 受取日時
   */
  @Column({ name: 'received_at', type: 'datetime', nullable: true, comment: '受取日時' })
  receivedAt?: Date | null

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at', comment: '作成日時' })
  createdAt!: Date
}
