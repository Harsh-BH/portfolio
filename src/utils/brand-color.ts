/**
 * Hover colour for a brand icon. Several brands are black or close to it
 * (Next.js, AWS, NumPy) and vanish on the dark background, so those fall back
 * to the ink colour there.
 */
export const brandHover = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const isNearBlack = 0.299 * r + 0.587 * g + 0.114 * b < 70
  return { color: hex, _dark: { color: isNearBlack ? 'ink' : hex } }
}
