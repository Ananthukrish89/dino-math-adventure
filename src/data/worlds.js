const worlds = [
  {
    id: 'counting-caves',
    name: 'Counting Caves',
    emoji: '🌋',
    description: 'Number recognition and counting (1–20)',
    unlockCondition: null, // always unlocked
    unlockableDino: 'baby-trex',
    totalLevels: 8,
  },
  {
    id: 'addition-jungle',
    name: 'Addition Jungle',
    emoji: '🌿',
    description: 'Simple addition, sums up to 10',
    unlockCondition: { worldId: 'counting-caves', level: 5 },
    unlockableDino: 'triceratops',
    totalLevels: 8,
  },
  {
    id: 'subtraction-summit',
    name: 'Subtraction Summit',
    emoji: '🏔️',
    description: 'Simple subtraction within 10',
    unlockCondition: { worldId: 'addition-jungle', level: 5 },
    unlockableDino: 'stegosaurus',
    totalLevels: 8,
  },
]

export default worlds

export function getWorldById(id) {
  return worlds.find((w) => w.id === id)
}
