import { BuildingKind, BuildingKindType } from '@/database/commons/enums'
import { MarketProductionLine, Order, ShopProductionLine } from '@/database/commons/schemas'
import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー:建物管理Entity
 */
@Entity({ name: 'user_buildings', database: process.env.DB_NAME, comment: 'ユーザー:建物管理' })
export class UserBuildingEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ユーザーID
   */
  @Index()
  @Column({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * 建物MID
   */
  @Column({ name: 'building_mid', type: 'varchar', length: 64, comment: '建物MID' })
  buildingMid!: string

  /**
   * 種別
   */
  @Column({ name: 'type', type: 'enum', enum: Object.values(BuildingKind), comment: '種別' })
  type!: BuildingKindType

  /**
   * 配置X座標
   */
  @Column({ name: 'position_x', type: 'smallint', unsigned: true, comment: '配置X座標' })
  positionX!: number

  /**
   * 配置Y座標
   */
  @Column({ name: 'position_y', type: 'smallint', unsigned: true, comment: '配置Y座標' })
  positionY!: number

  /**
   * 反転フラグ
   */
  @Column({ name: 'reversed', type: 'tinyint', unsigned: true, comment: '反転フラグ', transformer: tsBool })
  reversed!: boolean

  /**
   * 建物番号
   */
  @Column({ name: 'index', type: 'tinyint', unsigned: true, comment: '建物番号' })
  index!: number

  /**
   * 建物Lv(0=建設中)
   */
  @Column({ name: 'level', type: 'tinyint', unsigned: true, comment: '建物Lv(0=建設中)' })
  level!: number

  /**
   * 発注スロット拡張Lv(有償)
   */
  @Column({ name: 'order_slot_level', type: 'tinyint', unsigned: true, default: 0, comment: '発注スロット拡張Lv(有償)' })
  orderSlotLevel!: number

  /**
   * 建設完了日時
   */
  @Column({ name: 'finish_at', type: 'datetime', nullable: true, default: null, comment: '建設完了日時' })
  finishAt!: Date | null

  /**
   * 完成フラグ
   */
  @Column({ name: 'completed', type: 'tinyint', unsigned: true, default: 0, comment: '完成フラグ', transformer: tsBool })
  completed!: boolean

  /**
   * 収納フラグ
   */
  @Column({ name: 'stored', type: 'tinyint', unsigned: true, default: 0, comment: '収納フラグ', transformer: tsBool })
  stored!: boolean

  /**
   * お気に入りフラグ
   */
  @Column({ name: 'favorite', type: 'tinyint', unsigned: true, default: 0, comment: 'お気に入りフラグ', transformer: tsBool })
  favorite!: boolean

  /**
   * 最終LvUp日時
   */
  @Column({ name: 'last_upgraded_at', type: 'datetime', nullable: true, default: null, comment: '最終LvUp日時' })
  lastUpgradedAt!: Date | null

  /**
   * 破棄日時
   */
  @Column({ name: 'disposed_at', type: 'datetime', nullable: true, default: null, comment: '破棄日時' })
  disposedAt!: Date | null

  /**
   * 生産ラインの配列
   */
  @Column({ name: 'production_lines', type: 'json', nullable: true, comment: '生産ラインの配列' })
  productionLines!: MarketProductionLine[] | ShopProductionLine[] | null

  /**
   * オーダー販売
   */
  @Column({ name: 'orders', type: 'json', nullable: true, comment: 'オーダー販売' })
  orders!: Order[] | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
