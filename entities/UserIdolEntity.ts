import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:アイドルEntity
 */
@Entity({ name: 'user_idols', comment: 'ユーザー:アイドル' })
export class UserIdolEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * アイドルMID
   */
  @PrimaryColumn({ name: 'idol_mid', type: 'char', length: 64, comment: 'アイドルMID' })
  idolMid!: string

  /**
   * Daの経験値
   */
  @Column({ name: 'exp_dance', type: 'int', unsigned: true, default: 0, comment: 'Daの経験値' })
  expDance!: number

  /**
   * Voの経験値
   */
  @Column({ name: 'exp_vocal', type: 'int', unsigned: true, default: 0, comment: 'Voの経験値' })
  expVocal!: number

  /**
   * Pfの経験値
   */
  @Column({ name: 'exp_performance', type: 'int', unsigned: true, default: 0, comment: 'Pfの経験値' })
  expPerformance!: number

  /**
   * テンションゲージ
   */
  @Column({ name: 'tension_gauge', type: 'tinyint', unsigned: true, default: 0, comment: 'テンションゲージ' })
  tensionGauge!: number

  /**
   * 最終テンション上昇日時
   */
  @Column({ name: 'last_tension_up_at', type: 'datetime', nullable: true, comment: '最終テンション上昇日時' })
  lastTensionUpAt?: Date | null

  /**
   * ファン数
   */
  @Column({ name: 'fan_count', type: 'mediumint', unsigned: true, default: 0, comment: 'ファン数' })
  fanCount!: number

  /**
   * 実写化フラグ
   */
  @Column({ name: 'real_image', type: 'tinyint', unsigned: true, default: 0, comment: '実写化フラグ' })
  realImage!: boolean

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

  /**
   * 削除日時
   */
  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt?: Date | null
}
