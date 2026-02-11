export function calculateStars(heartsRemaining) {
  if (heartsRemaining >= 3) return 3
  if (heartsRemaining >= 2) return 2
  return 1
}
