import { create } from 'zustand'

const useAudioStore = create((set) => ({
  currentTrack: null,
  volume: 0.3,
  isMuted: false,

  setTrack: (track) => set({ currentTrack: track }),
  setVolume: (volume) => set({ volume }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}))

export default useAudioStore
