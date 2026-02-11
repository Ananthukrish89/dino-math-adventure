import countingCaves from './counting-caves'
import additionJungle from './addition-jungle'
import subtractionSummit from './subtraction-summit'

const allLevels = {
  'counting-caves': countingCaves,
  'addition-jungle': additionJungle,
  'subtraction-summit': subtractionSummit,
}

export default allLevels

export function getLevelConfig(worldId, level) {
  const worldLevels = allLevels[worldId]
  if (!worldLevels) return null
  return worldLevels.find((l) => l.level === level) || null
}
