import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm'

/**
 * シリアルコード：コードEntity
 */
@Entity({ name: 'serial_code_contents', database: process.env.DB_NAME, comment: 'シリアルコード：コード' })
export class SerialCodeContentEntity {
  /**
   * ID
   */
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true, comment: 'ID' })
  id!: number

  /**
   * シリアルコードID
   */
  @Column({ name: 'serial_code_id', type: 'int', unsigned: true, comment: 'シリアルコードID' })
  serialCodeId!: number

  /**
   * コード
   */
  @Column({ name: 'code', type: 'varchar', length: 11, unique: true, comment: 'コード' })
  code!: string

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
