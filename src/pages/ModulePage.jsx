import { useParams, useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

// ─── Fila de nivel individual ─────────────────────────────────
function LevelRow({ level, index, state, moduleColor, onClick }) {
  // state: 'locked' | 'available' | 'completed'
  const isLocked    = state === 'locked'
  const isCompleted = state === 'completed'
  const isAvailable = state === 'available'

  const iconMap = {
    locked:    '🔒',
    completed: '✅',
    available: '▶️',
  }

  const badgeColor = isCompleted ? '#10B981'
    : isAvailable ? moduleColor
    : '#334155'

  return (
    <div
      id={`level-row-${level.id}`}
      className={`level-row ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`}
      onClick={isLocked ? undefined : onClick}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      {/* Número de nivel */}
      <div style={{
        width: 44, height: 44, borderRadius: 14, flexShrink: 0,
        background: isCompleted
          ? 'rgba(16,185,129,0.2)'
          : isAvailable
          ? `${moduleColor}22`
          : 'rgba(255,255,255,0.05)',
        border: `2px solid ${isCompleted ? '#10B98166' : isAvailable ? moduleColor + '55' : '#1E293B'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem',
        transition: 'all 0.2s ease',
      }}>
        {iconMap[state]}
      </div>

      {/* Info del nivel */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontWeight: 700, fontSize: '0.9rem',
          color: isLocked ? '#475569' : '#E2E8F0',
          marginBottom: 3,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          Nivel {index + 1}: {level.title}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: '#475569', fontSize: '0.72rem' }}>
            📖 {level.flashcards.length} tarjetas
          </span>
          <span style={{ color: '#334155', fontSize: '0.6rem' }}>•</span>
          <span style={{ color: '#475569', fontSize: '0.72rem' }}>
            🧠 {level.quiz.length} preguntas
          </span>
        </div>
      </div>

      {/* XP badge */}
      <div style={{
        background: `${badgeColor}22`,
        border: `1px solid ${badgeColor}44`,
        color: isLocked ? '#334155' : badgeColor,
        borderRadius: 999, padding: '4px 10px',
        fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
      }}>
        +{level.xpReward} XP
      </div>
    </div>
  )
}

// ─── Módulo header ────────────────────────────────────────────
function ModuleHeader({ mod, completedCount, onBack }) {
  const pct = mod.levels.length > 0
    ? Math.round((completedCount / mod.levels.length) * 100) : 0

  return (
    <div style={{
      padding: '16px 20px 20px',
      background: `linear-gradient(180deg, ${mod.color}18 0%, transparent 100%)`,
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      flexShrink: 0,
    }}>
      {/* Back + título */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <button
          id="module-back-btn"
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#94A3B8', cursor: 'pointer', fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.6rem' }}>{mod.icon}</span>
            <div>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1.2rem', fontWeight: 800,
                color: mod.color, margin: 0,
              }}>
                {mod.shortTitle}
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.72rem', margin: 0 }}>
                {mod.difficultyLabel} · Año {mod.year}
              </p>
            </div>
          </div>
        </div>
        {/* Badge progreso */}
        <div style={{
          background: `${mod.color}22`, color: mod.color,
          border: `1px solid ${mod.color}44`,
          borderRadius: 999, padding: '5px 12px',
          fontSize: '0.75rem', fontWeight: 700, flexShrink: 0,
        }}>
          {completedCount}/{mod.levels.length}
        </div>
      </div>

      {/* Descripción */}
      <p style={{ color: '#64748B', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 14 }}>
        {mod.description}
      </p>

      {/* Barra de progreso del módulo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${pct}%`, borderRadius: 999,
            background: pct === 100
              ? 'linear-gradient(90deg, #10B981, #34D399)'
              : `linear-gradient(90deg, ${mod.color}, ${mod.color}aa)`,
            transition: 'width 0.8s ease',
            boxShadow: `0 0 8px ${mod.color}55`,
          }} />
        </div>
        <span style={{ color: mod.color, fontSize: '0.72rem', fontWeight: 700, flexShrink: 0 }}>
          {pct}%
        </span>
      </div>
    </div>
  )
}

// ─── Página de módulo ─────────────────────────────────────────
export default function ModulePage() {
  const { moduleId } = useParams()
  const navigate     = useNavigate()
  const { getModuleById, isLevelUnlocked, isLevelCompleted } = useGame()

  const mod = getModuleById(moduleId)

  if (!mod) {
    return (
      <div style={{
        height: '100dvh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24,
        color: '#94A3B8',
      }}>
        <span style={{ fontSize: '3rem' }}>🔍</span>
        <p>Módulo no encontrado</p>
        <button className="btn-primary" onClick={() => navigate('/')} style={{ padding: '12px 24px' }}>
          Volver al inicio
        </button>
      </div>
    )
  }

  const completedCount = mod.levels.filter(l => isLevelCompleted(l.id)).length

  const getLevelState = (levelId) => {
    if (isLevelCompleted(levelId)) return 'completed'
    if (isLevelUnlocked(levelId))  return 'available'
    return 'locked'
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <ModuleHeader
        mod={mod}
        completedCount={completedCount}
        onBack={() => navigate('/')}
      />

      {/* ── Lista de niveles ── */}
      <div className="scroll-area" style={{ flex: 1 }}>
        <div style={{ padding: '16px 20px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {mod.levels.map((level, idx) => (
            <div
              key={level.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.07}s` }}
            >
              <LevelRow
                level={level}
                index={idx}
                state={getLevelState(level.id)}
                moduleColor={mod.color}
                onClick={() => navigate(`/level/${level.id}`)}
              />
            </div>
          ))}

          {/* Mensaje si todo completado */}
          {completedCount === mod.levels.length && (
            <div
              className="glass-card animate-pop-in"
              style={{
                padding: '20px', textAlign: 'center', marginTop: 8,
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.25)',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏆</div>
              <p style={{ color: '#34D399', fontWeight: 700, fontSize: '1rem' }}>
                ¡Módulo completado!
              </p>
              <p style={{ color: '#64748B', fontSize: '0.82rem', marginTop: 4 }}>
                Has dominado todos los niveles de {mod.shortTitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
