import { useRef, useCallback, useEffect } from 'react'
import { Howl, Howler } from 'howler'
import useSettingsStore from '../stores/useSettingsStore'
import useAudioStore from '../stores/useAudioStore'
import { getSfxPath, getMusicPath } from '../utils/audio'

const DEFAULT_MUSIC_VOLUME = 0.3

// Module-level state for audio unlock (shared across all hook instances)
let audioUnlocked = false
let pendingMusic = null
let unlockListenerAdded = false

/**
 * Audio hook that wraps Howler.js for SFX and background music.
 * Respects musicOn / sfxOn from the settings store.
 * Handles Chrome's autoplay policy by deferring playback until first user gesture.
 */
export default function useAudio() {
  const musicRef = useRef(null)
  const currentTrackRef = useRef(null)

  const sfxOn = useSettingsStore((s) => s.sfxOn)
  const musicOn = useSettingsStore((s) => s.musicOn)
  const setTrack = useAudioStore((s) => s.setTrack)

  /**
   * Actually start a music track (called after audio is unlocked).
   */
  const startMusic = useCallback((trackName) => {
    // Don't restart the same track
    if (currentTrackRef.current === trackName && musicRef.current) return

    // Stop current music
    if (musicRef.current) {
      try {
        musicRef.current.stop()
        musicRef.current.unload()
      } catch {
        // Silently ignore
      }
    }

    const path = getMusicPath(trackName)
    if (!path) return

    try {
      const music = new Howl({
        src: [path],
        volume: DEFAULT_MUSIC_VOLUME,
        loop: true,
        onloaderror: () => {
          musicRef.current = null
          currentTrackRef.current = null
        },
        onplayerror: (_id, err) => {
          // Retry once after unlock
          music.once('unlock', () => {
            music.play()
          })
        },
      })
      music.play()
      musicRef.current = music
      currentTrackRef.current = trackName
      setTrack(trackName)
    } catch {
      // Silently ignore
    }
  }, [setTrack])

  // Set up the one-time unlock listener
  useEffect(() => {
    if (unlockListenerAdded || audioUnlocked) return

    const unlock = () => {
      audioUnlocked = true

      // Resume Howler's AudioContext if it was suspended
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        Howler.ctx.resume()
      }

      // Play any music that was requested before unlock
      if (pendingMusic) {
        const track = pendingMusic
        pendingMusic = null
        startMusic(track)
      }

      document.removeEventListener('click', unlock)
      document.removeEventListener('touchstart', unlock)
      document.removeEventListener('keydown', unlock)
    }

    document.addEventListener('click', unlock, { once: false })
    document.addEventListener('touchstart', unlock, { once: false })
    document.addEventListener('keydown', unlock, { once: false })
    unlockListenerAdded = true

    return () => {
      // Don't remove listeners on unmount — they're shared module-level
    }
  }, [startMusic])

  /**
   * Play a sound effect by name. Fires once and forgets.
   * SFX are triggered by user gestures (clicks), so autoplay isn't an issue.
   */
  const playSfx = useCallback((name) => {
    if (!sfxOn) return

    const path = getSfxPath(name)
    if (!path) return

    try {
      const sound = new Howl({
        src: [path],
        volume: 0.5,
        onloaderror: () => {},
        onplayerror: () => {},
      })
      sound.play()
    } catch {
      // Silently ignore
    }
  }, [sfxOn])

  /**
   * Play a background music track by name. Loops continuously.
   * If audio isn't unlocked yet, queues the request for after first user gesture.
   */
  const playMusic = useCallback((trackName) => {
    if (!musicOn) return

    if (!audioUnlocked) {
      // Queue for after first user interaction
      pendingMusic = trackName
      return
    }

    startMusic(trackName)
  }, [musicOn, startMusic])

  /**
   * Stop the currently playing music track.
   */
  const stopMusic = useCallback(() => {
    pendingMusic = null
    if (musicRef.current) {
      try {
        musicRef.current.stop()
        musicRef.current.unload()
      } catch {
        // Silently ignore
      }
      musicRef.current = null
      currentTrackRef.current = null
      setTrack(null)
    }
  }, [setTrack])

  /**
   * Set the volume of the currently playing music.
   */
  const setMusicVolume = useCallback((vol) => {
    if (musicRef.current) {
      try {
        musicRef.current.volume(vol)
      } catch {
        // Silently ignore
      }
    }
  }, [])

  return { playSfx, playMusic, stopMusic, setMusicVolume }
}
