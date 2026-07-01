import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import './index.css'

// Páginas (se añadirán en Fase 4; aquí importamos placeholders funcionales)
import HomePage from './pages/HomePage'
import ModulePage from './pages/ModulePage'
import LevelPage from './pages/LevelPage'
import LevelCompletePage from './pages/LevelCompletePage'
import NoHeartsPage from './pages/NoHeartsPage'

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter basename="/asir-pwa">
        <div
          id="app-shell"
          className="relative"
          style={{
            height: '100dvh',
            maxWidth: '480px',
            margin: '0 auto',
            background: 'linear-gradient(180deg, #0F0F23 0%, #1A1A3E 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Routes>
            {/* Home — Skill Tree / mapa de módulos */}
            <Route path="/" element={<HomePage />} />

            {/* Módulo — lista de niveles */}
            <Route path="/module/:moduleId" element={<ModulePage />} />

            {/* Sesión de aprendizaje activa */}
            <Route path="/level/:levelId" element={<LevelPage />} />

            {/* Pantalla de celebración al completar nivel */}
            <Route path="/complete/:levelId" element={<LevelCompletePage />} />

            {/* Sin corazones */}
            <Route path="/no-hearts" element={<NoHeartsPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </GameProvider>
  )
}
