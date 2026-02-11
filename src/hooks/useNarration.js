import { useState, useCallback, useRef, useEffect } from 'react'

/**
 * Web Speech API wrapper for speaking text aloud.
 * Provides speak(), cancel(), and isSpeaking state.
 * Graceful fallback: if speechSynthesis is unavailable, speak() is a no-op.
 */
export default function useNarration() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const queueRef = useRef([])
  const speakingRef = useRef(false)
  const voicesLoadedRef = useRef(false)
  const cachedVoiceRef = useRef(null)

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  // Preload voices — Chrome loads them asynchronously
  useEffect(() => {
    if (!isSupported) return

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length > 0) {
        voicesLoadedRef.current = true
        cachedVoiceRef.current = pickBestVoice(voices)
      }
    }

    loadVoices()
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
    }
  }, [isSupported])

  /**
   * Process the next utterance in the queue.
   */
  const processQueue = useCallback(() => {
    if (!isSupported) return
    if (speakingRef.current) return
    if (queueRef.current.length === 0) {
      setIsSpeaking(false)
      return
    }

    const text = queueRef.current.shift()
    speakingRef.current = true
    setIsSpeaking(true)

    try {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.85
      utterance.pitch = 1.05

      const voice = cachedVoiceRef.current
      if (voice) utterance.voice = voice

      utterance.onend = () => {
        speakingRef.current = false
        processQueue()
      }

      utterance.onerror = () => {
        speakingRef.current = false
        processQueue()
      }

      window.speechSynthesis.speak(utterance)
    } catch {
      speakingRef.current = false
      setIsSpeaking(false)
    }
  }, [isSupported])

  /**
   * Queue text to be spoken aloud. Does not interrupt current speech.
   * @param {string} text - The text to speak
   */
  const speak = useCallback((text) => {
    if (!isSupported || !text) return

    queueRef.current.push(text)
    processQueue()
  }, [isSupported, processQueue])

  /**
   * Cancel all current and queued speech.
   */
  const cancel = useCallback(() => {
    if (!isSupported) return

    try {
      queueRef.current = []
      speakingRef.current = false
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    } catch {
      // Silently ignore
    }
  }, [isSupported])

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (isSupported) {
        try {
          queueRef.current = []
          window.speechSynthesis.cancel()
        } catch {
          // Silently ignore
        }
      }
    }
  }, [isSupported])

  return { speak, cancel, isSpeaking }
}

/**
 * Pick the most natural-sounding English voice available.
 * Prefers enhanced/premium voices, then well-known natural voices.
 */
function pickBestVoice(voices) {
  // Preferred voices in order (macOS/iOS have great built-in voices)
  const preferredNames = [
    'Samantha (Enhanced)',
    'Karen (Enhanced)',
    'Samantha',
    'Karen',
    'Moira',
    'Tessa',
    'Fiona',
    'Daniel (Enhanced)',
    'Daniel',
    'Google UK English Female',
    'Google US English',
    'Microsoft Zira',
    'Microsoft Jenny',
  ]

  for (const name of preferredNames) {
    const match = voices.find((v) => v.name === name)
    if (match) return match
  }

  // Fall back to any English voice that sounds natural (non-compact)
  const naturalEnglish = voices.find(
    (v) =>
      v.lang.startsWith('en') &&
      !v.name.toLowerCase().includes('compact') &&
      !v.name.toLowerCase().includes('espeak')
  )
  if (naturalEnglish) return naturalEnglish

  // Fall back to any English voice
  const english = voices.find((v) => v.lang.startsWith('en'))
  if (english) return english

  return null
}
