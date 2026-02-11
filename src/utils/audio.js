/**
 * Audio file path constants and helpers.
 * All paths are relative to the public directory root.
 */

const SFX_BASE = '/assets/audio/sfx'
const MUSIC_BASE = '/assets/audio/music'

const SFX_FILES = {
  'correct': 'correct.mp3',
  'wrong': 'wrong.mp3',
  'level-complete': 'level-complete.mp3',
  'button-tap': 'button-tap.mp3',
  'drag-pickup': 'drag-pickup.mp3',
  'drag-place': 'drag-place.mp3',
  'dino-unlock': 'dino-unlock.mp3',
}

const MUSIC_FILES = {
  'menu': 'menu-loop.mp3',
  'counting-caves': 'counting-caves-loop.mp3',
  'addition-jungle': 'addition-jungle-loop.mp3',
  'subtraction-summit': 'subtraction-summit-loop.mp3',
}

/**
 * Get the full path to an SFX file by name.
 * @param {string} name - SFX name (e.g. 'correct', 'wrong')
 * @returns {string|null} Path or null if unknown name
 */
export function getSfxPath(name) {
  const file = SFX_FILES[name]
  return file ? `${SFX_BASE}/${file}` : null
}

/**
 * Get the full path to a music track file by name.
 * @param {string} trackName - Track name (e.g. 'menu', 'counting-caves')
 * @returns {string|null} Path or null if unknown name
 */
export function getMusicPath(trackName) {
  const file = MUSIC_FILES[trackName]
  return file ? `${MUSIC_BASE}/${file}` : null
}

export { SFX_FILES, MUSIC_FILES }
