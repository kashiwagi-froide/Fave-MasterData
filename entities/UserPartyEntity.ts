import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ライブ編成アイドル情報
 */
export interface Idol {
  index: number
  idolMid: string
  costumeMid: string
  eyeColorMid: string
}

/**
 * ユーザー:ライブ編成
 */
@Entity({ name: 'user_parties', comment: 'ユーザー:ライブ編成' })
export class UserPartyEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * 編成index
   */
  @PrimaryColumn({ name: 'index', type: 'tinyint', unsigned: true, comment: '編成index' })
  index!: number

  /**
   * 編成名
   */
  @Column({ name: 'name', type: 'varchar', length: 8, comment: '編成名' })
  name!: string

  /**
   * 編成アイドル情報の配列
   */
  @Column({ name: 'idols', type: 'json', comment: '編成アイドル情報の配列' })
  idols!: Idol[]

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
