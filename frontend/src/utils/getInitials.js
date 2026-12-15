/**
 * Returns up to two uppercase initials for a name.
 *   "Deanne Wood"       -> "DW"
 *   "Madonna"           -> "M"
 *   "Mary Jane Watson"  -> "MW" (first and last word)
 * Returns "" for empty or non-string input.
 */
export function getInitials(name) {
  if (typeof name !== 'string') return ''

  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ''

  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ''

  return (first + last).toUpperCase()
}

export default getInitials