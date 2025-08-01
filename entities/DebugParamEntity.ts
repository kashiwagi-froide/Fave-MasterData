import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm'

/**
 * デバッグパラメーター
 */
@Entity({ name: '_debug_params', comment: 'デバッグパラメーター' })
export class DebugParamEntity {
  /**
   * キー
   */
  @PrimaryColumn({ name: 'key', type: 'varchar', length: 32, comment: 'キー' })
  key!: string

  /**
   * 値
   */
  @Column({ name: 'value', type: 'varchar', length: 255, comment: '値' })
  value!: string

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date
}

export const DebugParamKeys = {
  ServerTimeDifference: 'serverTimeDifference',
} as const
export type DebugParamKeysType = (typeof DebugParamKeys)[keyof typeof DebugParamKeys]
