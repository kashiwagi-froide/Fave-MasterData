/**
 * Boolean変換
 */
export const tsBool = {
  to: (value: boolean) => (value ? 1 : 0),
  from: (value: number) => value === 1,
}
