import { useParams, useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import LearningEngine from '../components/LearningEngine'

/**
 * LevelPage — Wrapper de ruta que resuelve el nivel y lo pasa al LearningEngine.
 * Toda la lógica de sesión está en LearningEngine + useGameEngine.
 */
export default function LevelPage() {
  const { levelId } = useParams()
  const navigate    = useNavigate()
  const { getLevelById, isLevelUnlocked } = useGame()

  const found = getLevelById(levelId)

  // Nivel no existe
  if (!found) {
    return (
      <div style={{
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        color: '#94A3B8',
      }}>
        <span style={{ fontSize: '3rem' }}>🔍</span>
        <p>Nivel no encontrado</p>
        <button
          className="btn-primary"
          onClick={() => navigate('/')}
          style={{ padding: '12px 24px' }}
        >
          Volver al inicio
        </button>
      </div>
    )
  }

  // Nivel bloqueado (acceso directo por URL)
  if (!isLevelUnlocked(levelId)) {
    return (
      <div style={{
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        textAlign: 'center',
        color: '#94A3B8',
      }}>
        <span style={{ fontSize: '3rem' }}>🔒</span>
        <p style={{ fontWeight: 600 }}>Este nivel está bloqueado</p>
        <p style={{ fontSize: '0.85rem' }}>Completa los niveles anteriores para desbloquearlo.</p>
        <button
          className="btn-primary"
          onClick={() => navigate(`/module/${found.module.id}`)}
          style={{ padding: '12px 24px' }}
        >
          Ver módulo
        </button>
      </div>
    )
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <LearningEngine level={found.level} module={found.module} />
    </div>
  )
}
