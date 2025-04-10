import { BaseEntity, Column, CreateDateColumn, Entity, PrimaryColumn, Timestamp } from 'typeorm'

/**
 * ログイントークンEntity
 */
@Entity({ name: 'login_tokens', database: process.env.DB_NAME, comment: 'ログイントークン' })
export class LoginTokenEntity extends BaseEntity {
  @PrimaryColumn({ type: 'char', length: 64, comment: 'トークン' })
  id!: string

  /**
   * ゲームユーザーID
   */
  @Column({ name: 'uid', type: 'char', length: 64, nullable: false, unique: true, comment: 'ゲームユーザーID' })
  uid!: string

  /**
   * 有効期限日時
   */
  @Column({ name: 'expired_at', type: 'datetime', nullable: false, comment: '有効期限日時' })
  expiredAt?: Timestamp

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at', nullable: false })
  createdAt!: Timestamp
}
