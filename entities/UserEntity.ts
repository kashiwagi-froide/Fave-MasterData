import { UserStatus, UserStatusType } from '@/database/commons/enums'
import { CurrentLive, GameOption, Idol, LiveOption, PlayerIcon, PopupTimeSale, RestoreRequest, RestoreResult } from '@/database/commons/schemas'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザーEntity
 */
@Entity({ name: 'users', database: process.env.DB_NAME, comment: 'ユーザー' })
export class UserEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ゲームユーザーID
   */
  @Column({ name: 'uid', type: 'char', length: 36, unique: true, comment: 'ゲームユーザーID' })
  uid!: string

  /**
   * ユーザー名
   */
  @Column({ name: 'name', type: 'varchar', length: 8, comment: 'ユーザー名' })
  name!: string

  /**
   * プレイヤーアイコン
   */
  @Column({ name: 'icon', type: 'json', comment: 'プレイヤーアイコン' })
  icon!: PlayerIcon

  /**
   * 背景MID
   */
  @Column({ name: 'background_mid', type: 'varchar', length: 64, comment: '背景MID' })
  backgroundMid!: string

  /**
   * ホーム編成アイドルの配列
   */
  @Column({ name: 'home_idols', type: 'json', comment: 'ホーム編成アイドルの配列' })
  homeIdols!: Idol[]

  /**
   * 所持コイン
   */
  @Column({ name: 'coin', type: 'int', unsigned: true, default: 0, comment: '所持コイン' })
  coin!: number

  /**
   * 総獲得コイン
   */
  @Column({ name: 'coin_total', type: 'int', unsigned: true, default: 0, comment: '総獲得コイン' })
  coinTotal!: number

  /**
   * 所持キャッシュ(無料)
   */
  @Column({ name: 'cash_free', type: 'int', unsigned: true, default: 0, comment: '所持キャッシュ(無料)' })
  cashFree!: number

  /**
   * 所持キャッシュ(有料)Apple
   */
  @Column({ name: 'cash_paid_apple', type: 'int', unsigned: true, default: 0, comment: '所持キャッシュ(有料)Apple' })
  cashPaidApple!: number

  /**
   * 所持キャッシュ(有料)Google
   */
  @Column({ name: 'cash_paid_google', type: 'int', unsigned: true, default: 0, comment: '所持キャッシュ(有料)Google' })
  cashPaidGoogle!: number

  /**
   * 経験値
   */
  @Column({ name: 'exp', type: 'int', unsigned: true, default: 0, comment: '経験値' })
  exp!: number

  /**
   * アイテムボックスLv
   */
  @Column({ name: 'item_box_level', type: 'tinyint', unsigned: true, default: 0, comment: 'アイテムボックスLv' })
  itemBoxLevel!: number

  /**
   * 突発タイムセール
   */
  @Column({ name: 'popup_time_sale', type: 'json', nullable: true, default: null, comment: '突発タイムセール' })
  popupTimeSale!: PopupTimeSale | null

  /**
   * チュートリアル状況
   */
  @Column({ name: 'tutorial', type: 'tinyint', unsigned: true, default: 0, comment: 'チュートリアル状況' })
  tutorial!: number

  /**
   * ログインハッシュ
   */
  @Column({ name: 'login_hash', type: 'varchar', length: 64, nullable: true, default: null, comment: 'ログインハッシュ' })
  loginHash!: string

  /**
   * 最終ログイン日時
   */
  @Column({ name: 'last_logged_in_at', type: 'datetime', nullable: true, default: null, comment: '最終ログイン日時' })
  lastLoggedInAt!: Date | null

  /**
   * ログイン総数
   */
  @Column({ name: 'login_total', type: 'smallint', unsigned: true, default: 0, comment: 'ログイン総数' })
  loginTotal!: number

  /**
   * ログイン連続数
   */
  @Column({ name: 'login_streak', type: 'smallint', unsigned: true, default: 0, comment: 'ログイン連続数' })
  loginStreak!: number

  /**
   * 利用規約同意日時
   */
  @Column({ name: 'agreed_at', type: 'datetime', nullable: true, default: null, comment: '利用規約同意日時' })
  agreedAt!: Date | null

  /**
   * 生年月日
   */
  @Column({ name: 'birthday', type: 'date', nullable: true, default: null, comment: '生年月日' })
  birthday!: string

  /**
   * 状態
   */
  @Column({ name: 'status', type: 'enum', enum: Object.values(UserStatus), comment: '状態' })
  status!: UserStatusType

  /**
   * ユーザー状態メモ
   */
  @Column({ name: 'memo', type: 'varchar', length: 1024, nullable: true, default: null, comment: 'ユーザー状態メモ' })
  memo!: string | null

  /**
   * 抽選されたタウンのマスコット
   */
  @Column({ name: 'visiting_mascots', type: 'json', comment: '抽選されたタウンのマスコット' })
  visitingMascots!: string[]

  /**
   * マスコット最終訪問日時
   */
  @Column({ name: 'last_visited_mascot_at', type: 'datetime', comment: 'マスコット最終訪問日時' })
  lastVisitedMascotAt!: Date

  /**
   * オプション
   */
  @Column({ name: 'options', type: 'json', comment: 'オプション' })
  options!: GameOption

  /**
   * ライブオプション
   */
  @Column({ name: 'live_options', type: 'json', comment: 'ライブオプション' })
  liveOptions!: LiveOption

  /**
   * 残りライブ回数
   */
  @Column({ name: 'live_count_remain', type: 'tinyint', default: 0, comment: '残りライブ回数' })
  liveCountRemain!: number

  /**
   * 現在挑戦中のライブ情報
   */
  @Column({ name: 'current_live', type: 'json', nullable: true, default: null, comment: '現在挑戦中のライブ情報' })
  currentLive!: CurrentLive | null

  /** プレイヤー復旧の要求情報 */
  @Column({ name: 'restore_request', type: 'json', nullable: true, default: null, comment: 'プレイヤー復旧の要求情報' })
  restoreRequest!: RestoreRequest | null

  /** プレイヤー復旧の結果情報 */
  @Column({ name: 'restore_result', type: 'json', nullable: true, default: null, comment: 'プレイヤー復旧の結果情報' })
  restoreResult!: RestoreResult | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
