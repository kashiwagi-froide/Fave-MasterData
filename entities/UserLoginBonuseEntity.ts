import { CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn } from 'typeorm'

/**
 * ユーザー:ログインボーナス
 */
@Entity({ name: 'user_login_bonuses', comment: 'ユーザー:ログインボーナス' })
export class UserLoginBonusEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * ログイン日
   */
  @PrimaryColumn({ name: 'target_date', type: 'date', comment: 'ログイン日' })
  targetDate!: Date

  /**
   * ログインボーナスMID
   */
  @PrimaryColumn({ name: 'login_bonus_mid', type: 'char', length: 64, comment: 'ログインボーナスMID' })
  loginBonusMid!: string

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
