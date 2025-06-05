import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:ライブ管理
 */
@Entity({ name: 'user_lives', comment: 'ユーザー:ライブ管理' })
export class UserLiveEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * 楽曲MID
   */
  @PrimaryColumn({ name: 'song_mid', type: 'char', length: 64, comment: '楽曲MID' })
  songMid!: string

  /**
   * Sランククリア回数
   */
  @Column({ name: 'clear_s_count', type: 'smallint', unsigned: true, default: 0, comment: 'Sランククリア回数' })
  clearSCount!: number

  /**
   * Aランククリア回数
   */
  @Column({ name: 'clear_a_count', type: 'smallint', unsigned: true, default: 0, comment: 'Aランククリア回数' })
  clearACount!: number

  /**
   * Bランククリア回数
   */
  @Column({ name: 'clear_b_count', type: 'smallint', unsigned: true, default: 0, comment: 'Bランククリア回数' })
  clearBCount!: number

  /**
   * Cランククリア回数
   */
  @Column({ name: 'clear_c_count', type: 'smallint', unsigned: true, default: 0, comment: 'Cランククリア回数' })
  clearCCount!: number

  /**
   * ハイスコア
   */
  @Column({ name: 'high_score', type: 'mediumint', unsigned: true, default: 0, comment: 'ハイスコア' })
  highScore!: number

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
