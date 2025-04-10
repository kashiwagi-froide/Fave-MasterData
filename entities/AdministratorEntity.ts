import { verify } from '@node-rs/argon2'
import { BaseEntity, Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, Timestamp, UpdateDateColumn } from 'typeorm'

/**
 * 管理者Entity
 */
@Entity({ name: 'administrators', database: process.env.DB_NAME, comment: '管理者' })
export class AdministratorEntity extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * ログインメールアドレス
   */
  @Column({ name: 'email', type: 'varchar', length: 64, nullable: false, unique: true, comment: 'ログインメールアドレス' })
  email!: string

  /**
   * ログインパスワードハッシュ
   */
  @Column({ name: 'password', type: 'varchar', length: 255, nullable: false, comment: 'ログインパスワードハッシュ' })
  password!: string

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

  /**
   * 認証
   * @param email
   * @param password
   * @returns
   */
  static async authenticate(email: string, password: string): Promise<number | null> {
    const administrator = await this.findOne({ where: { email } })
    if (administrator) {
      const matched = await verify(administrator.password, `${process.env.PASSWORD_PEPPER}${password}`)
      if (matched) {
        return administrator.id
      }
    }
    return null
  }
}
