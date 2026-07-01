import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

// ─── Partícula de confeti ─────────────────────────────────────
const CONFETTI_COLORS = [
  '#6C63FF', '#A78BFA', '#F59E0B', '#10B981',
  '#EF4444', '#3B82F6', '#EC4899', '#FCD34D',
]

function ConfettiParticle({ style }) {
  return <div className="confetti-particle" style={style} />
}

function ConfettiExplosion({ count = 60 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    width: `${6 + Math.random() * 8}px`,
    height: `${6 + Math.random() * 8}px`,
    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
    animationDuration: `${1.8 + Math.random() * 2}s`,
    animationDelay: `${Math.random() * 0.6}s`,
    top: '-10px',
  }))

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map(p => (
        <ConfettiParticle
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            width: p.width,
            height: p.height,
            borderRadius: p.borderRadius,
            background: p.color,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
          }}
        />
      ))}
    </div>
  )
}

// ─── Estrella animada ─────────────────────────────────────────
function AnimatedStar({ delay = 0, filled = true }) {
  return (
    <span
      className={filled ? 'animate-star-burst' : ''}
      style={{
        fontSize: '2.8rem',
        display: 'inline-block',
        animationDelay: `${delay}s`,
        opacity: filled ? 1 : 0.18,
        filter: filled ? 'drop-shadow(0 0 8px #F59E0B)' : 'none',
      }}
    >
      ⭐
    </span>
  )
}

// ─── Fila de estadística ──────────────────────────────────────
function StatRow({ icon, label, value, color = '#94A3B8' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: '1.1rem' }}>{icon}</span>
        <span style={{ color: '#94A3B8', fontSize: '0.88rem' }}>{label}</span>
      </div>
      <span style={{ color, fontWeight: 700, fontSize: '0.95rem' }}>{value}</span>
    </div>
  )
}

// ─── Página de nivel completado ───────────────────────────────
export default function LevelCompletePage() {
  const { levelId } = useParams()
  const navigate    = useNavigate()
  const { getLevelById, xp, userLevel, totalXP, streakDays } = useGame()

  const found  = getLevelById(levelId)
  const level  = found?.level
  const mod    = found?.module

  // Calcular estrellas desde sessionStorage (guardadas por ResultScreen)
  // Como no tenemos acceso directo, usamos XP del nivel como proxy
  const stars = 3 // En producción: leer de sessionStorage post-quiz

  const [showConfetti, setShowConfetti] = useState(true)
  const [xpVisible, setXpVisible]       = useState(false)

  useEffect(() => {
    // Retardar la animación del XP para que aparezca tras el título
    const t = setTimeout(() => setXpVisible(true), 400)
    // Apagar confeti tras 4s
    const t2 = setTimeout(() => setShowConfetti(false), 4000)
    return () => { clearTimeout(t); clearTimeout(t2) }
  }, [])

  const moduleColor = mod?.color ?? '#6C63FF'

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* ── Confeti ── */}
      {showConfetti && <ConfettiExplosion count={70} />}

      {/* ── Fondo radial glow ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 60% 40% at 50% 20%, ${moduleColor}18 0%, transparent 70%)`,
        zIndex: 0,
      }} />

      {/* ── Contenido ── */}
      <div
        className="scroll-area"
        style={{ flex: 1, padding: '32px 24px 24px', position: 'relative', zIndex: 1 }}
      >
        {/* Estrellas */}
        <div style={{
          display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 16,
        }}>
          {[0, 1, 2].map(i => (
            <AnimatedStar key={i} delay={i * 0.18} filled={i < stars} />
          ))}
        </div>

        {/* Título principal */}
        <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: 8 }}>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '2rem', fontWeight: 900, margin: 0,
            background: `linear-gradient(135deg, #E2E8F0, ${moduleColor})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            ¡Nivel superado!
          </h1>
          {level && (
            <p style={{ color: '#64748B', fontSize: '0.85rem', marginTop: 6 }}>
              {mod?.icon} {mod?.shortTitle} · {level.title}
            </p>
          )}
        </div>

        {/* XP ganado (animado) */}
        <div
          className={xpVisible ? 'animate-pop-in' : ''}
          style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))',
            border: '1px solid rgba(245,158,11,0.35)',
            borderRadius: 20, padding: '20px 24px',
            textAlign: 'center', marginBottom: 20,
            opacity: xpVisible ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          <div style={{ color: '#FCD34D', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 4 }}>
            XP GANADO
          </div>
          <div style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '3rem', fontWeight: 900,
            color: '#F59E0B', lineHeight: 1,
          }}>
            +{level?.xpReward ?? 0}
          </div>
          <div style={{ color: '#92400E', fontSize: '0.75rem', marginTop: 6 }}>
            XP total acumulado: {totalXP}
          </div>
        </div>

        {/* Stats de sesión */}
        <div
          className="glass-card animate-fade-in-up"
          style={{ padding: '4px 16px', marginBottom: 20 }}
        >
          <StatRow icon="🏆" label="Nivel de usuario" value={`Nv. ${userLevel}`} color="#A78BFA" />
          <StatRow icon="🔥" label="Racha actual" value={`${streakDays} días`} color="#F59E0B" />
          <StatRow icon="⭐" label="XP total" value={totalXP} color="#6C63FF" />
        </div>

        {/* Siguiente nivel sugerido */}
        <div
          className="glass-card"
          style={{
            padding: '14px 16px', marginBottom: 24,
            borderLeft: `3px solid ${moduleColor}`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>🚀</span>
          <div>
            <p style={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.88rem', margin: 0 }}>
              ¡Sigue el momentum!
            </p>
            <p style={{ color: '#64748B', fontSize: '0.76rem', marginTop: 2 }}>
              El siguiente nivel está desbloqueado
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            id="complete-continue-btn"
            className="btn-primary btn-success"
            onClick={() => navigate('/')}
            style={{ width: '100%', height: 54, fontSize: '1rem' }}
          >
            🏠 Volver al mapa
          </button>
          {mod && (
            <button
              id="complete-module-btn"
              className="btn-primary"
              onClick={() => navigate(`/module/${mod.id}`)}
              style={{
                width: '100%', height: 46, fontSize: '0.9rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                boxShadow: 'none',
              }}
            >
              Ver más niveles de {mod.shortTitle}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
