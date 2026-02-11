import { createHashRouter } from 'react-router-dom'
import App from './App'
import SplashScreen from './components/screens/SplashScreen'
import MainMenu from './components/screens/MainMenu'
import WorldMap from './components/screens/WorldMap'
import LevelSelect from './components/screens/LevelSelect'
import GameplayScreen from './components/screens/GameplayScreen'
import LevelComplete from './components/screens/LevelComplete'
import DinoPark from './components/screens/DinoPark'
import DinoAlbum from './components/screens/DinoAlbum'
import ParentDashboard from './components/screens/ParentDashboard'
import Settings from './components/screens/Settings'
import Tutorial from './components/screens/Tutorial'

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <SplashScreen /> },
      { path: 'menu', element: <MainMenu /> },
      { path: 'worlds', element: <WorldMap /> },
      { path: 'worlds/:worldId', element: <LevelSelect /> },
      { path: 'play/:worldId/:level', element: <GameplayScreen /> },
      { path: 'complete/:worldId/:level', element: <LevelComplete /> },
      { path: 'park', element: <DinoPark /> },
      { path: 'album', element: <DinoAlbum /> },
      { path: 'parent', element: <ParentDashboard /> },
      { path: 'settings', element: <Settings /> },
      { path: 'tutorial', element: <Tutorial /> },
    ],
  },
])

export default router
