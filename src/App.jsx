import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import ErrorBoundary from './components/ErrorBoundary'
import GameContainer from './components/ui/GameContainer'
import RotateDeviceOverlay from './components/ui/RotateDeviceOverlay'
import LoadingScreen from './components/ui/LoadingScreen'

function App() {
  const location = useLocation()

  return (
    <ErrorBoundary>
      <GameContainer>
        <Suspense fallback={<LoadingScreen />}>
          <AnimatePresence mode="wait">
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </Suspense>
      </GameContainer>
      <RotateDeviceOverlay />
    </ErrorBoundary>
  )
}

export default App
