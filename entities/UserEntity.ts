import { UserStatus, UserStatusType } from '@/database/commons/enums'
import { CurrentLive, GameOption, Idol, LiveOption, PopupTimeSale } from '@/database/commons/schemas'
import { tsBool } from '@/database/commons/transformer'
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
  @Column({ name: 'uid', type: 'char', length: 64, unique: true, comment: 'ゲームユーザーID' })
  uid!: string

  /**
   * ユーザー名
   */
  @Column({ name: 'name', type: 'varchar', length: 8, comment: 'ユーザー名' })
  name!: string

  /**
   * アバター衣装MID
   */
  @Column({ name: 'avatar_costume_mid', type: 'varchar', length: 64, comment: 'アバター衣装MID' })
  avatarCostumeMid!: string

  /**
   * アバター目MID
   */
  @Column({ name: 'avatar_eye_mid', type: 'varchar', length: 64, comment: 'アバター目MID' })
  avatarEyeMid!: string

  /**
   * アバター髪MID
   */
  @Column({ name: 'avatar_hair_mid', type: 'varchar', length: 64, comment: 'アバター髪MID' })
  avatarHairMid!: string

  /**
   * アバター装飾品MID
   */
  @Column({ name: 'avatar_accessory_mid', type: 'varchar', length: 64, comment: 'アバター装飾品MID' })
  avatarAccessoryMid!: string

  /**
   * アバターエモートMID
   */
  @Column({ name: 'avatar_emote_mid', type: 'varchar', length: 64, comment: 'アバターエモートMID' })
  avatarEmoteMid!: string

  /**
   * ホームアバター表示
   */
  @Column({ name: 'avatar_visible', type: 'tinyint', unsigned: true, default: 1, comment: 'ホームアバター表示', transformer: tsBool })
  homeAvatarDisplay!: boolean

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
   * 最終ログイン日時
   */
  @Column({ name: 'last_logged_in_at', type: 'datetime', nullable: true, default: null, comment: '最終ログイン日時' })
  lastLoggedInAt!: Date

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
  @Column({ name: 'memo', type: 'varchar', length: 255, nullable: true, default: null, comment: 'ユーザー状態メモ' })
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
   * 現在挑戦中のライブ情報
   */
  @Column({ name: 'current_live', type: 'json', nullable: true, default: null, comment: '現在挑戦中のライブ情報' })
  currentLive!: CurrentLive | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
