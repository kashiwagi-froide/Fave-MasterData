/**
 * お知らせ種別
 */
export const NoticeKind = {
  UPDATE: 'update',
  CAMPAIGN: 'campaign',
  ISSUE: 'issue',
} as const
export type NoticeKindType = (typeof NoticeKind)[keyof typeof NoticeKind]

/**
 * ユーザー状態
 */
export const UserStatus = {
  ACTIVE: 'active',
  BAN: 'ban',
} as const
export type UserStatusType = (typeof UserStatus)[keyof typeof UserStatus]

/**
 * プラットフォーム
 */
export const Platform = {
  GOOGLE: 'google',
  APPLE: 'apple',
} as const
export type PlatformType = (typeof Platform)[keyof typeof Platform]

/**
 * OSの種類
 */
export const OS = {
  ANDROID: 'android',
  IOS: 'ios',
} as const
export type OSType = (typeof OS)[keyof typeof OS]
