/**
 * 内容
 */
export interface Content {
  /** 種別 */
  type: number
  /** 対象ID */
  sourceId?: string
  /** 数量 */
  value: number
}

/**
 * 編成アイドル情報
 */
export interface Idol {
  /** アイドル枠index */
  index: number
  /** アイドルMID */
  idolMid: string
  /** アイドル衣装MID */
  costumeMid: string
  /** アイドル目のカラーMID */
  eyeColorMid: string
  /** アイドル髪のカラーMID */
  hairColorMid: string
  /** アイドル装飾品MID */
  accessoryMid: string
  /** アイドルエモートMID */
  emoteMid?: string
}

/**
 * プレイヤーアイコン情報
 */
export interface PlayerIcon {
  /** アイコンフェイスMID */
  faceMid?: string
  /** アイコンフレームMID */
  frameMid?: string
  /** アイコンセットMID */
  setMid?: string
}

/**
 * ゲームオプション
 */
export interface GameOption {
  /** BGM音量 */
  volumeBgm: number
  /** SE音量 */
  volumeSe: number
  /** ボイス音量 */
  volumeVoice: number
  /** 課金アラート */
  purchaseAlert: boolean
  /** グラフィック設定 */
  graphic: number
  /** ライブ回数回復通知 */
  notificationRecovery: boolean
  /** 建設完了通知 */
  notificationBuild: boolean
  /** 作業完了通知 */
  notificationWork: boolean
  /** 運営からの通知 */
  notificationOperation: boolean
}

/**
 * ライブオプション
 */
export interface LiveOption {
  /** グラフィック設定 */
  graphic: number
  /** BGM音量 */
  volumeBgm: number
  /** SE音量 */
  volumeSe: number
  /** スコア表示 */
  displayScore: boolean
  /** 最注目アイドル表示 */
  displayMostAttention: boolean
  /** アクティブライン表示 */
  displayActiveLine: boolean
  /** 歌詞表示 */
  displayLyrics: boolean
}

/**
 * 現在挑戦中のライブ情報
 */
export interface CurrentLive {
  /** 楽曲MID */
  songMid: string
  /** パーティIndex */
  partyIndex: number
  /** 開始日時 */
  startAt: string
  /** パーティのアイドル毎のスコアリスト */
  scores: number[]
}

/**
 * プレイヤー復旧の要求情報
 */
export interface RestoreRequest {
  /** 復旧対象ユーザーID */
  restoreTargetId: number
  /** 登録日時 */
  registeredAt: string
}

/**
 * プレイヤー復旧の結果情報
 */
export interface RestoreResult {
  /** 処理日時 */
  consumedAt: string
}

/**
 * 素材施設の生産ライン情報
 */
export interface MarketProductionLine {
  productIndex: number
  startAt: string
  finishAt: string
}

/**
 * お店施設の生産ライン情報
 */
export interface ShopProductionLine {
  slotNumber: number
  finishAt: string
}

/**
 * 突発タイムセール
 */
export interface PopupTimeSale {
  /** ユーザー:建物管理ID */
  userBuildingId: number
  /** 発注アイテムIndex */
  marketProductIndex: number
  /** セール終了日時 */
  finishAt: string
}

/**
 * 納品アイテム(タスク)
 */
export interface TaskDeliveryItem {
  /** アイテムMID */
  itemMid: string
  /** 納品数 */
  value: number
}

/**
 * 納品アイテム(オーダー販売)
 */
export interface OrderDeliveryItem {
  /** 街のお店のオーダー販売MID */
  townShopOrderMid: string
  /** 納品数 */
  value: number
}

/**
 * オーダー販売情報
 */
export interface Order {
  /** 顧客種別 */
  customerType: number
  /** 顧客のソースMID */
  customerSourceMid: string
  /** 納品アイテム情報 */
  deliveries: OrderDeliveryItem[]
  /** レア顧客 */
  rare: boolean
  /** 所要時間(秒) */
  costTime: number
  /** 納品日時 */
  finishAt: string | null
  /** キャンセル数 */
  cancelCount: number
  /** リロード情報 */
  reload: {
    /** リロード開始日時 */
    startAt: string
    /** リロード完了日時 */
    finishAt: string
  } | null
}

/**
 * ガチャ結果
 */
export interface GachaResult {
  /** トレーディングカードMID */
  tradingCardMid: string
  /** スターランク */
  starRank: number
  /** 重複時のガチャポイント */
  duplicatePoint: number | null
}
