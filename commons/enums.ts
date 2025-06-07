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

/**
 * 管理ツール権限
 */
export const AdminPermission = {
  ACCOUNT_READ: 'accountRead',
  ACCOUNT_WRITE: 'accountWrite',
  CONTACT_READ: 'contactRead',
  CONTACT_REPLY: 'contactReply',
  MAINTENANCE_READ: 'maintenanceRead',
  MAINTENANCE_WRITE: 'maintenanceWrite',
  NOTICE_READ: 'noticeRead',
  NOTICE_WRITE: 'noticeWrite',
  PRESENT_BOX_READ: 'presentBoxRead',
  PRESENT_BOX_WRITE: 'presentBoxWrite',
  USER_READ: 'userRead',
  VERSION_READ: 'versionRead',
  VERSION_WRITE: 'versionWrite',
} as const
export type AdminPermissionType = (typeof AdminPermission)[keyof typeof AdminPermission]
