export const SQL_KEYWORDS = [
  'SELECT',
  'FROM',
  'WHERE',
  'ORDER',
  'GROUP',
  'BY',
  'LIMIT',
  'OFFSET',
  'UPDATE',
  'SET',
  'DELETE',
  'INSERT',
  'VALUES',
  'INTO',
  'AS',
  'ON',
  'JOIN',
  'INNER',
  'LEFT',
  'RIGHT',
  'FULL',
  'AND',
  'OR',
  'NOT',
  'EXISTS',
  'NULL',
  'IS',
]

const dtf = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

export type JstParts = {
  year: string
  month: string
  day: string
  hour: string
  minute: string
  second: string
}

/**
 * JSTのISO8601文字列に変換
 * - 例 [2025-01-01T00:00:00+09:00]
 * @param date
 * @returns
 */
export function toJst(date: Date) {
  const { year, month, day, hour, minute, second } = getJstParts(date)
  return `${year}-${month}-${day}T${hour}:${minute}:${second}+09:00`
}

export function getJstParts(date: Date) {
  const parts: Record<string, string> = {}
  for (const part of dtf.formatToParts(date)) {
    if (part.type !== 'literal') {
      parts[part.type] = part.value
    }
  }
  return parts as JstParts
}

export function red(text: string) {
  return `\x1b[31m${text}\x1b[0m`
}

export function green(text: string) {
  return `\x1b[32m${text}\x1b[0m`
}

export function yellow(text: string) {
  return `\x1b[33m${text}\x1b[0m`
}

export function cyan(text: string) {
  return `\x1b[36m${text}\x1b[0m`
}
