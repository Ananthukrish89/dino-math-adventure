import { useState, useEffect } from 'react'

function RotateDeviceOverlay() {
  const [showOverlay, setShowOverlay] = useState(false)

  useEffect(() => {
    const checkOrientation = () => {
      setShowOverlay(window.innerWidth < 768 && window.innerHeight > window.innerWidth)
    }

    checkOrientation()
    window.addEventListener('resize', checkOrientation)
    return () => window.removeEventListener('resize', checkOrientation)
  }, [])

  if (!showOverlay) return null

  return (
    <div className="fixed inset-0 z-50 bg-dino-green flex flex-col items-center justify-center text-white text-center p-8">
      <div className="text-7xl mb-6">📱🔄</div>
      <h2 className="text-2xl font-display mb-3">Please rotate your device!</h2>
      <p className="text-lg opacity-90">
        Dino Math Adventure works best in landscape mode
      </p>
    </div>
  )
}

export default RotateDeviceOverlay
