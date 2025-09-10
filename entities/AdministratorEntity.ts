import { tsBool } from '@/database/commons/transformer'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * 管理者Entity
 */
@Entity({ name: 'administrators', database: process.env.DB_NAME, comment: '管理者' })
export class AdministratorEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * 管理ツール役割ID
   */
  @Index()
  @Column({ name: 'role_id', type: 'int', unsigned: true, comment: '管理ツール役割ID' })
  roleId!: number

  /**
   * ログインメールアドレス
   */
  @Column({ name: 'email', type: 'varchar', length: 64, unique: true, comment: 'ログインメールアドレス' })
  email!: string

  /**
   * ログインパスワードハッシュ
   */
  @Column({ name: 'password', type: 'varchar', length: 255, comment: 'ログインパスワードハッシュ' })
  password!: string

  /**
   * 管理者名
   */
  @Column({ name: 'name', type: 'varchar', length: 32, comment: '管理者名' })
  name!: string

  /**
   * 有効フラグ
   */
  @Column({ name: 'enabled', type: 'tinyint', unsigned: true, comment: '有効フラグ', transformer: tsBool })
  enabled!: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
