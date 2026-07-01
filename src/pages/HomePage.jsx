import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

// ─── XP Bar de usuario ────────────────────────────────────────
function UserXPBar({ xp, totalXP, userLevel, xpProgressPercent }) {
  const xpInLevel = xp % 100
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {/* Badge de nivel */}
      <div style={{
        width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
        background: 'linear-gradient(135deg, #6C63FF, #A78BFA)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 900, fontSize: '0.9rem', color: 'white',
        boxShadow: '0 0 16px #6C63FF66',
      }}>
        {userLevel}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ color: '#94A3B8', fontSize: '0.72rem', fontWeight: 600 }}>
            Nivel {userLevel}
          </span>
          <span style={{ color: '#6C63FF', fontSize: '0.72rem', fontWeight: 700 }}>
            {xpInLevel} / 100 XP
          </span>
        </div>
        <div className="xp-bar-track">
          <div className="xp-bar-fill" style={{ width: `${xpProgressPercent}%` }} />
        </div>
      </div>
    </div>
  )
}

// ─── Tarjeta de estadística pequeña ──────────────────────────
function StatPill({ icon, value, label, color }) {
  return (
    <div style={{
      flex: 1,
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14,
      padding: '10px 8px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '1.2rem' }}>{icon}</div>
      <div style={{ color, fontWeight: 800, fontSize: '1rem', marginTop: 2 }}>{value}</div>
      <div style={{ color: '#475569', fontSize: '0.68rem', marginTop: 1 }}>{label}</div>
    </div>
  )
}

// ─── Nodo del Skill Tree ──────────────────────────────────────
function ModuleCard({ mod, completedCount, navigate }) {
  const pct = mod.levels.length > 0
    ? Math.round((completedCount / mod.levels.length) * 100)
    : 0
  const allDone = completedCount === mod.levels.length

  return (
    <div
      id={`module-card-${mod.id}`}
      className="animate-slide-up"
      onClick={() => navigate(`/module/${mod.id}`)}
      style={{
        background: allDone
          ? 'rgba(16,185,129,0.08)'
          : 'rgba(255,255,255,0.035)',
        border: `1.5px solid ${allDone ? '#10B98140' : mod.color + '33'}`,
        borderRadius: 20,
        padding: '18px 20px',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = `0 12px 32px ${mod.color}22`
        e.currentTarget.style.borderColor = mod.color + '66'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = allDone ? '#10B98140' : mod.color + '33'
      }}
    >
      {/* Glow de fondo sutil */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 100, height: 100, borderRadius: '50%',
        background: mod.color,
        opacity: 0.06, pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Icono */}
        <div style={{
          width: 52, height: 52, borderRadius: 16, flexShrink: 0,
          background: `linear-gradient(135deg, ${mod.color}33, ${mod.color}11)`,
          border: `2px solid ${mod.color}44`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.6rem',
        }}>
          {mod.icon}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: '1rem',
              color: '#E2E8F0',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {mod.shortTitle}
            </span>
            {allDone && (
              <span style={{ fontSize: '0.8rem' }}>✅</span>
            )}
          </div>
          <div style={{ color: '#64748B', fontSize: '0.75rem', marginBottom: 8 }}>
            {mod.difficultyLabel} · {mod.levels.length} niveles
          </div>

          {/* Mini barra de progreso */}
          <div style={{
            height: 5, background: 'rgba(255,255,255,0.07)',
            borderRadius: 999, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${pct}%`,
              background: allDone
                ? 'linear-gradient(90deg, #10B981, #34D399)'
                : `linear-gradient(90deg, ${mod.color}, ${mod.color}aa)`,
              borderRadius: 999,
              transition: 'width 0.8s ease',
              boxShadow: allDone ? '0 0 8px #10B98166' : `0 0 8px ${mod.color}55`,
            }} />
          </div>
        </div>

        {/* Progreso numérico */}
        <div style={{
          background: allDone ? 'rgba(16,185,129,0.2)' : `${mod.color}22`,
          color: allDone ? '#34D399' : mod.color,
          border: `1px solid ${allDone ? '#10B98144' : mod.color + '44'}`,
          borderRadius: 999,
          padding: '4px 10px',
          fontSize: '0.72rem',
          fontWeight: 700,
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          {completedCount}/{mod.levels.length}
        </div>
      </div>
    </div>
  )
}

// ─── Página principal ─────────────────────────────────────────
export default function HomePage() {
  const {
    xp, totalXP, userLevel, xpProgressPercent,
    hearts, MAX_HEARTS, streakDays,
    curriculum, isLevelCompleted,
    totalQuizzesDone, totalCorrectAnswers,
  } = useGame()
  const navigate = useNavigate()

  const accuracy = totalQuizzesDone > 0
    ? Math.round((totalCorrectAnswers / (totalCorrectAnswers + (totalQuizzesDone * 4 - totalCorrectAnswers))) * 100)
    : 0

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

      {/* ════ SCROLL BODY ════ */}
      <div className="scroll-area" style={{ flex: 1 }}>
        <div style={{ padding: '20px 20px 24px' }}>

          {/* ── Logo + título ── */}
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', marginBottom: 20,
          }}>
            <div>
              <h1 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1.6rem', fontWeight: 900, margin: 0,
                background: 'linear-gradient(135deg, #E2E8F0, #A78BFA)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                🎓 ASIR Academy
              </h1>
              <p style={{ color: '#475569', fontSize: '0.78rem', marginTop: 2 }}>
                Currículo oficial · Micro-lecciones 3-5 min
              </p>
            </div>

            {/* Corazones en cabecera */}
            <div style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'flex-end', gap: 2,
            }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {Array.from({ length: MAX_HEARTS }).map((_, i) => (
                  <span key={i} style={{
                    fontSize: '1rem',
                    filter: i < hearts ? 'none' : 'grayscale(1) opacity(0.3)',
                    transition: 'all 0.3s ease',
                  }}>❤️</span>
                ))}
              </div>
              {hearts < MAX_HEARTS && (
                <span style={{ color: '#EF4444', fontSize: '0.65rem' }}>
                  Reg. en {4}h
                </span>
              )}
            </div>
          </div>

          {/* ── XP Bar ── */}
          <div className="glass-card" style={{ padding: '14px 16px', marginBottom: 16 }}>
            <UserXPBar
              xp={xp}
              totalXP={totalXP}
              userLevel={userLevel}
              xpProgressPercent={xpProgressPercent}
            />
          </div>

          {/* ── Estadísticas rápidas ── */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            <StatPill
              icon="🔥"
              value={streakDays}
              label="días racha"
              color={streakDays > 0 ? '#F59E0B' : '#475569'}
            />
            <StatPill
              icon="⭐"
              value={totalXP}
              label="XP total"
              color="#A78BFA"
            />
            <StatPill
              icon="🎯"
              value={`${totalCorrectAnswers}`}
              label="aciertos"
              color="#10B981"
            />
          </div>

          {/* ── Sección Skill Tree ── */}
          <div style={{ marginBottom: 12 }}>
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', marginBottom: 14,
            }}>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1rem', fontWeight: 800,
                color: '#E2E8F0', margin: 0,
              }}>
                Árbol de habilidades
              </h2>
              <span style={{
                color: '#6C63FF', fontSize: '0.75rem', fontWeight: 600,
              }}>
                {curriculum.modules.reduce((acc, m) =>
                  acc + m.levels.filter(l => isLevelCompleted(l.id)).length, 0
                )}&nbsp;/&nbsp;
                {curriculum.modules.reduce((acc, m) => acc + m.levels.length, 0)} completados
              </span>
            </div>

            {/* Módulos ordenados por dificultad */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[...curriculum.modules]
                .sort((a, b) => a.difficulty - b.difficulty)
                .map((mod, idx) => (
                  <div
                    key={mod.id}
                    style={{ animationDelay: `${idx * 0.06}s` }}
                  >
                    <ModuleCard
                      mod={mod}
                      completedCount={mod.levels.filter(l => isLevelCompleted(l.id)).length}
                      navigate={navigate}
                    />
                  </div>
                ))}
            </div>
          </div>

          {/* ── Footer ── */}
          <p style={{
            textAlign: 'center', color: '#1E293B',
            fontSize: '0.7rem', marginTop: 24,
          }}>
            ASIR Academy · Ciclo Superior · todofp.es
          </p>
        </div>
      </div>

      {/* ════ BOTTOM NAV ════ */}
      <nav className="bottom-nav">
        <button id="nav-home" className="bottom-nav-item active">
          <span style={{ fontSize: '1.3rem' }}>🏠</span>
          <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>Inicio</span>
        </button>
        <button
          id="nav-stats"
          className="bottom-nav-item"
          onClick={() => {/* stats modal in future */}}
        >
          <span style={{ fontSize: '1.3rem' }}>📊</span>
          <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>Estadísticas</span>
        </button>
        <button
          id="nav-profile"
          className="bottom-nav-item"
        >
          <span style={{ fontSize: '1.3rem' }}>👤</span>
          <span style={{ fontSize: '0.65rem', fontWeight: 600 }}>Perfil</span>
        </button>
      </nav>
    </div>
  )
}
