import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * お問い合わせEntity
 */
@Entity({ name: 'contacts', database: process.env.DB_NAME, comment: 'お問い合わせ' })
export class ContactEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: string

  /**
   * ユーザーID
   */
  @Index()
  @Column({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * メールアドレス
   */
  @Column({ name: 'email', type: 'varchar', length: 64, comment: 'メールアドレス' })
  email!: string

  /**
   * お問い合わせ内容
   */
  @Column({ name: 'body', type: 'text', comment: 'お問い合わせ内容' })
  body!: string

  /**
   * 返信内容
   */
  @Column({ name: 'reply_body', type: 'text', nullable: true, comment: '返信内容' })
  replyBody!: string | null

  /**
   * 返信した管理者ID
   */
  @Index()
  @Column({ name: 'reply_administrator_id', type: 'int', unsigned: true, nullable: true, comment: '返信した管理者ID' })
  replyAdministratorId!: number | null

  /**
   * 返信日時
   */
  @Column({ name: 'reply_at', type: 'datetime', nullable: true, comment: '返信日時' })
  replyAt!: Date | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
