import { AdminPermissionType } from '@/database/commons/enums'
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

/**
 * 管理ツール役割Entity
 */
@Entity({ name: 'administrator_roles', database: process.env.DB_NAME, comment: '管理ツール役割' })
export class AdministratorRoleEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * 役割名
   */
  @Column({ name: 'name', type: 'varchar', length: 32, comment: '役割名' })
  name!: string

  /**
   * 権限Key(システム定義)の配列
   */
  @Column({ name: 'permissions', type: 'json', comment: '権限Key(システム定義)の配列' })
  permissions!: AdminPermissionType[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
