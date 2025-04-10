import { BaseEntity, Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, Timestamp, UpdateDateColumn } from 'typeorm'

/**
 * ユーザーEntity
 */
@Entity({ name: 'users', database: process.env.DB_NAME, comment: 'ユーザー' })
export class UserEntity extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ゲームユーザーID
   */
  @Column({ name: 'uid', type: 'char', length: 64, nullable: false, unique: true, comment: 'ゲームユーザーID' })
  uid!: string

  /**
   * 名前
   */
  @Column({ name: 'name', type: 'varchar', length: 32, nullable: false, comment: '名前' })
  name!: string

  /**
   * 作成日時
   */
  @CreateDateColumn({ name: 'created_at', nullable: false })
  createdAt!: Timestamp

  /**
   * 更新日時
   */
  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  updatedAt?: Timestamp | null

  /**
   * 削除日時
   */
  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt?: Timestamp | null
}
