/**
 * お知らせ種別
 */
export const NoticeKind = {
  Update: 'update',
  Campaign: 'campaign',
  Issue: 'issue',
} as const
export type NoticeKindType = (typeof NoticeKind)[keyof typeof NoticeKind]

/**
 * お知らせタグ
 */
export const NoticeTagKind = {
  Release: 'release',
  Update: 'update',
  Event: 'event',
  Campaign: 'campaign',
} as const
export type NoticeTagKindType = (typeof NoticeTagKind)[keyof typeof NoticeTagKind]

/**
 * バナー遷移先種別
 */
export const BannerKind = {
  Notice: 'notice',
  Shop: 'shop',
  Gacha: 'gacha',
} as const
export type BannerKindType = (typeof BannerKind)[keyof typeof BannerKind]

/**
 * ユーザー状態
 */
export const UserStatus = {
  Active: 'active',
  Ban: 'ban',
  Maintainer: 'maintainer',
  PurchaseTester: 'purchaseTester',
} as const
export type UserStatusType = (typeof UserStatus)[keyof typeof UserStatus]

/**
 * プラットフォーム
 */
export const Platform = {
  Google: 'google',
  Apple: 'apple',
} as const
export type PlatformType = (typeof Platform)[keyof typeof Platform]

/**
 * OSの種類
 */
export const OS = {
  Android: 'android',
  IOS: 'ios',
} as const
export type OSType = (typeof OS)[keyof typeof OS]

/**
 * タスクの種類
 */
export const Task = {
  TownAdvancement: 'townAdvancement',
  TownRequest: 'townRequest',
  IdolRequest: 'idolRequest',
  DailyQuest: 'dailyQuest',
} as const
export type TaskType = (typeof Task)[keyof typeof Task]

/**
 * アイテムグループ
 */
export const ItemGroup = {
  Material: 'material',
  Product: 'product',
  Rare: 'rare',
  QuestPoint: 'questPoint',
  Exists: 'exists',
  GachaTicket: 'gachaTicket',
  GachaPoint: 'gachaPoint',
  Event: 'event',
} as const
export type ItemGroupType = (typeof ItemGroup)[keyof typeof ItemGroup]

/**
 * 建物の種別
 */
export const BuildingKind = {
  LiveHouse: 'liveHouse',
  House: 'house',
  Market: 'market',
  Shop: 'shop',
  Decoration: 'decoration',
  UndevelopedLand: 'undevelopedLand',
  Untouchable: 'untouchable',
} as const
export type BuildingKindType = (typeof BuildingKind)[keyof typeof BuildingKind]

/**
 * シリアルコード種別
 */
export const SerialCodeKind = {
  General: 'general',
  Individual: 'individual',
} as const
export type SerialCodeKindType = (typeof SerialCodeKind)[keyof typeof SerialCodeKind]

/**
 * 管理ツール権限
 */
export const AdminPermission = {
  AccountRead: 'accountRead',
  AccountWrite: 'accountWrite',
  BannerRead: 'bannerRead',
  BannerWrite: 'bannerWrite',
  ContactRead: 'contactRead',
  ContactReply: 'contactReply',
  DataAnalysis: 'dataAnalysis',
  DebugTool: 'debugTool',
  GachaRead: 'gachaRead',
  GachaWrite: 'gachaWrite',
  MaintenanceRead: 'maintenanceRead',
  MaintenanceWrite: 'maintenanceWrite',
  NoticeRead: 'noticeRead',
  NoticeWrite: 'noticeWrite',
  PresentBoxRead: 'presentBoxRead',
  PresentBoxWrite: 'presentBoxWrite',
  SalesRead: 'salesRead',
  SerialCodeRead: 'serialCodeRead',
  SerialCodeWrite: 'serialCodeWrite',
  ShopRead: 'shopRead',
  ShopWrite: 'shopWrite',
  UserRead: 'userRead',
  UserWrite: 'userWrite',
  UserRestore: 'userRestore',
  VersionRead: 'versionRead',
  VersionWrite: 'versionWrite',
} as const
export type AdminPermissionType = (typeof AdminPermission)[keyof typeof AdminPermission]
