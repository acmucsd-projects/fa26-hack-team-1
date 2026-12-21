export function normalizePercent(percent) {
  const n =
    typeof percent === 'string' && percent.trim() !== ''
      ? Number(percent)
      : percent
  if (typeof n !== 'number' || !Number.isFinite(n)) return null
  return Math.min(100, Math.max(0, Math.round(n)))
}

export function getMatchLevel(percent) {
  const p = normalizePercent(percent)
  if (p === null) return null
  if (p >= 80) return 'great'
  if (p >= 65) return 'good'
  return 'okay'
}

export const LEVEL_TEXT = {
  great: 'Great match',
  good: 'Good match',
  okay: 'Okay match',
}