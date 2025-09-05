import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * ユーザー：使用シリアルコードEntity
 */
@Entity({ name: 'user_serial_codes', database: process.env.DB_NAME, comment: 'ユーザー：使用シリアルコード' })
export class UserSerialCodeEntity {
  /**
   * ユーザーID
   */
  @PrimaryColumn({ name: 'user_id', type: 'int', unsigned: true, comment: 'ユーザーID' })
  userId!: number

  /**
   * シリアルコード：コードID
   */
  @PrimaryColumn({ name: 'serial_code_content_id', type: 'int', unsigned: true, comment: 'シリアルコード：コードID' })
  serialCodeContentId!: number

  /**
   * シリアルコードID
   */
  @Index()
  @Column({ name: 'serial_code_id', type: 'int', unsigned: true, comment: 'シリアルコードID' })
  serialCodeId!: number

  /**
   * 受取日時
   */
  @Column({ name: 'received_at', type: 'datetime', nullable: true, comment: '受取日時' })
  receivedAt!: Date | null

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt!: Date | null
}
