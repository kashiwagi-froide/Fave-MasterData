import { tsBool } from '@/database/commons/transformer'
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
  lastTensionUpAt!: Date | null

  /**
   * 要求プレゼントアイテムMID
   */
  @Column({ name: 'request_present_item_mid', type: 'char', length: 64, nullable: true, comment: '要求プレゼントアイテムMID' })
  requestPresentItemMid!: string | null

  /**
   * 最終プレゼント要求達成日時
   */
  @Column({ name: 'last_request_present_at', type: 'datetime', nullable: true, comment: '最終プレゼント要求達成日時' })
  lastRequestPresentAt!: Date | null

  /**
   * ファン数
   */
  @Column({ name: 'fan_count', type: 'mediumint', unsigned: true, default: 0, comment: 'ファン数' })
  fanCount!: number

  /**
   * プレゼント要求に応えた回数
   */
  @Column({ name: 'request_present_count', type: 'smallint', unsigned: true, default: 0, comment: 'プレゼント要求に応えた回数' })
  requestPresentCount!: number

  /**
   * ライブでMVPを獲得した回数
   */
  @Column({ name: 'mvp_count', type: 'smallint', unsigned: true, default: 0, comment: 'ライブでMVPを獲得した回数' })
  mvpCount!: number

  /**
   * 実写化フラグ
   */
  @Column({ name: 'real_image', type: 'tinyint', unsigned: true, default: 0, comment: '実写化フラグ', transformer: tsBool })
  realImage!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
