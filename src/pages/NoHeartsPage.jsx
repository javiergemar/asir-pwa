import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

// ─── Corazón individual con animación ─────────────────────────
function HeartIcon({ filled, index }) {
  return (
    <div
      style={{
        width: 56, height: 56, borderRadius: 16,
        background: filled ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.04)',
        border: `2px solid ${filled ? '#EF444455' : 'rgba(255,255,255,0.08)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.8rem',
        filter: filled ? 'none' : 'grayscale(1) opacity(0.2)',
        transition: 'all 0.4s ease',
        transitionDelay: `${index * 0.1}s`,
        boxShadow: filled ? '0 0 16px rgba(239,68,68,0.3)' : 'none',
      }}
    >
      ❤️
    </div>
  )
}

// ─── Cuenta atrás ─────────────────────────────────────────────
function HeartCountdown({ lastHeartLostAt }) {
  const [remaining, setRemaining] = useState('')

  useEffect(() => {
    if (!lastHeartLostAt) return

    const tick = () => {
      const lostAt    = new Date(lastHeartLostAt).getTime()
      const nextRegen = lostAt + 4 * 60 * 60 * 1000  // +4 horas
      const diff      = nextRegen - Date.now()

      if (diff <= 0) {
        setRemaining('¡Pronto!')
        return
      }

      const h = Math.floor(diff / 3_600_000)
      const m = Math.floor((diff % 3_600_000) / 60_000)
      const s = Math.floor((diff % 60_000) / 1000)
      setRemaining(
        h > 0
          ? `${h}h ${m.toString().padStart(2, '0')}m`
          : `${m}m ${s.toString().padStart(2, '0')}s`
      )
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [lastHeartLostAt])

  if (!remaining) return null

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: 'rgba(239,68,68,0.1)',
      border: '1px solid rgba(239,68,68,0.25)',
      borderRadius: 14, padding: '10px 16px',
    }}>
      <span style={{ fontSize: '1.1rem' }}>⏱️</span>
      <div>
        <div style={{ color: '#FCA5A5', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em' }}>
          PRÓXIMA RECARGA EN
        </div>
        <div style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800, fontSize: '1.3rem', color: '#EF4444',
          letterSpacing: '0.04em',
        }}>
          {remaining}
        </div>
      </div>
    </div>
  )
}

// ─── Página sin corazones ─────────────────────────────────────
export default function NoHeartsPage() {
  const navigate = useNavigate()
  const { refillHearts, lastHeartLostAt, hearts, MAX_HEARTS } = useGame()

  const handleRefill = () => {
    refillHearts()
    navigate('/')
  }

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Fondo radial rojo */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(239,68,68,0.12) 0%, transparent 70%)',
      }} />

      <div
        className="scroll-area"
        style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '32px 24px', gap: 20,
          position: 'relative', zIndex: 1,
        }}
      >
        {/* ── Corazones vacíos ── */}
        <div
          className="animate-pop-in"
          style={{ display: 'flex', gap: 8, marginBottom: 8 }}
        >
          {Array.from({ length: MAX_HEARTS }).map((_, i) => (
            <HeartIcon key={i} filled={i < hearts} index={i} />
          ))}
        </div>

        {/* ── Título ── */}
        <div className="animate-fade-in-up" style={{ textAlign: 'center' }}>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '2rem', fontWeight: 900, margin: 0,
            color: '#EF4444',
          }}>
            ¡Sin vidas! 💔
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: 8, lineHeight: 1.6 }}>
            Has agotado todas tus vidas.<br />
            Espera a que se recarguen o continúa ahora.
          </p>
        </div>

        {/* ── Cuenta atrás ── */}
        <HeartCountdown lastHeartLostAt={lastHeartLostAt} />

        {/* ── Info de regeneración ── */}
        <div
          className="glass-card"
          style={{ padding: '16px 20px', width: '100%' }}
        >
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 12,
          }}>
            <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>💡</span>
            <div>
              <p style={{ color: '#E2E8F0', fontSize: '0.88rem', fontWeight: 600, margin: 0 }}>
                Sistema de corazones
              </p>
              <p style={{ color: '#64748B', fontSize: '0.78rem', marginTop: 4, lineHeight: 1.6 }}>
                Se regenera <strong style={{ color: '#94A3B8' }}>1 corazón cada 4 horas</strong>.
                Mantienes la racha aunque no puedas jugar ahora.
              </p>
            </div>
          </div>
        </div>

        {/* ── CTAs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
          {/* Rellenar (sin penalización en esta versión) */}
          <button
            id="refill-hearts-btn"
            className="btn-primary btn-success"
            onClick={handleRefill}
            style={{ width: '100%', height: 54, fontSize: '1rem' }}
          >
            💖 Continuar estudiando
          </button>

          <button
            id="go-home-btn"
            onClick={() => navigate('/')}
            style={{
              width: '100%', height: 46,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, color: '#64748B',
              cursor: 'pointer', fontSize: '0.9rem',
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            Ver el mapa de módulos
          </button>
        </div>

        {/* ── Motivación ── */}
        <p style={{
          color: '#1E293B', fontSize: '0.72rem',
          textAlign: 'center', lineHeight: 1.6,
        }}>
          "La constancia supera al talento" · Lleva {0} días de racha 🔥
        </p>
      </div>
    </div>
  )
}
