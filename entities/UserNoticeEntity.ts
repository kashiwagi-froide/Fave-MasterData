import { CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn } from 'typeorm'

/**
 * ユーザー:お知らせ既読
 */
@Entity({ name: 'user_notices', comment: 'ユーザー:お知らせ既読' })
export class UserNoticeEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * お知らせID
   */
  @PrimaryColumn({ name: 'notice_id', type: 'int', unsigned: true, comment: 'お知らせID' })
  noticeId!: number

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  /**
   * 削除日時
   */
  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt?: Date | null
}
