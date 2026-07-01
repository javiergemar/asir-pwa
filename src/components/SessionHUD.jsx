/**
 * HUD components — Header elements reutilizables para la sesión de aprendizaje.
 * Incluye: HeartsRow, ProgressBar, ModeChip, SessionXPBadge
 */

// ─── Corazones ───────────────────────────────────────────────

/**
 * HeartsRow — Fila de corazones (rellenos y vacíos).
 * @prop {number} current - Corazones actuales
 * @prop {number} max     - Máximo de corazones
 * @prop {boolean} lostOne - true durante un frame para animar el último perdido
 */
export function HeartsRow({ current, max = 5, lostOne = false }) {
  return (
    <div
      id="hearts-display"
      style={{ display: 'flex', gap: 4, alignItems: 'center' }}
      aria-label={`${current} de ${max} corazones`}
    >
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < current
        const justLost = lostOne && i === current // el que acaba de perderse
        return (
          <span
            key={i}
            style={{
              fontSize: '1.25rem',
              lineHeight: 1,
              transition: 'all 0.3s ease',
              filter: filled ? 'none' : 'grayscale(1) opacity(0.35)',
              transform: justLost ? 'scale(1.4)' : 'scale(1)',
              animation: justLost ? 'heartbeat 0.5s ease-in-out' : 'none',
            }}
          >
            ❤️
          </span>
        )
      })}
    </div>
  )
}

// ─── Barra de Progreso ────────────────────────────────────────

/**
 * ProgressBar — Barra de progreso animada con porcentaje.
 * @prop {number} percent     - 0-100
 * @prop {string} color       - Color del relleno
 * @prop {string} label       - Texto descriptivo (accesibilidad)
 */
export function ProgressBar({ percent, color = '#6C63FF', label = 'Progreso' }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      style={{ flex: 1 }}
    >
      <div
        style={{
          height: 8,
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 999,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, percent))}%`,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${color}, ${color}cc)`,
            transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
            boxShadow: `0 0 8px ${color}66`,
          }}
        />
      </div>
    </div>
  )
}

// ─── Chip de Modo ────────────────────────────────────────────

/**
 * ModeChip — Pastilla que indica el modo actual (Estudio / Quiz).
 */
export function ModeChip({ mode }) {
  const isStudy = mode === 'study'
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      background: isStudy ? 'rgba(108,99,255,0.18)' : 'rgba(245,158,11,0.18)',
      border: `1px solid ${isStudy ? 'rgba(108,99,255,0.4)' : 'rgba(245,158,11,0.4)'}`,
      color: isStudy ? '#A78BFA' : '#FCD34D',
      borderRadius: 999,
      padding: '4px 12px',
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.05em',
    }}>
      {isStudy ? '📖 ESTUDIO' : '🧠 QUIZ'}
    </div>
  )
}

// ─── XP de sesión ─────────────────────────────────────────────

/**
 * SessionXPBadge — Muestra el XP ganado en esta sesión.
 */
export function SessionXPBadge({ xp }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'rgba(245,158,11,0.15)',
      border: '1px solid rgba(245,158,11,0.3)',
      borderRadius: 999,
      padding: '4px 10px',
      fontSize: '0.75rem',
      fontWeight: 700,
      color: '#FCD34D',
    }}>
      ⭐ +{xp} XP
    </div>
  )
}

// ─── Contador de pregunta/tarjeta ────────────────────────────

/**
 * StepCounter — "3 / 5" con la tarjeta/pregunta actual.
 */
export function StepCounter({ current, total, label }) {
  return (
    <span style={{ color: '#64748B', fontSize: '0.8rem', fontWeight: 500 }}>
      {label} {current + 1}<span style={{ color: '#334155' }}>/{total}</span>
    </span>
  )
}
