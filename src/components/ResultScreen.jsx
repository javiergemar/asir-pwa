/**
 * ResultScreen — Pantalla de resultados al finalizar el Quiz de un nivel.
 * Muestra: estrellas de rendimiento, XP ganado, errores y botón de continuar.
 *
 * @prop {number}   sessionXP     - XP ganado en la sesión (preguntas correctas)
 * @prop {number}   xpReward      - XP total del nivel (si lo completa)
 * @prop {number}   totalQuestions
 * @prop {number}   livesLost
 * @prop {Array}    wrongAnswers  - Lista de { question, selectedIndex }
 * @prop {Function} onContinue    - Navegar a la pantalla de nivel completado
 * @prop {string}   moduleColor
 */
export default function ResultScreen({
  sessionXP,
  xpReward,
  totalQuestions,
  livesLost,
  wrongAnswers = [],
  onContinue,
  moduleColor = '#6C63FF',
}) {
  const correctCount = totalQuestions - livesLost
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0

  // ── Estrellado 1-3 según precisión
  const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : 1

  const starEmojis = ['⭐', '⭐', '⭐'].map((s, i) =>
    i < stars ? (
      <span key={i} className="animate-pop-in" style={{ fontSize: '2.5rem', animationDelay: `${i * 0.15}s`, display: 'inline-block' }}>
        ⭐
      </span>
    ) : (
      <span key={i} style={{ fontSize: '2.5rem', opacity: 0.2 }}>⭐</span>
    )
  )

  const getMessage = () => {
    if (stars === 3) return { title: '¡Perfecto! 🎉', sub: 'Dominas este nivel', color: '#10B981' }
    if (stars === 2) return { title: '¡Muy bien! 👍', sub: 'Sigue practicando para mejorar', color: '#F59E0B' }
    return { title: '¡Sigue así! 💪', sub: 'Repite el nivel para consolidar', color: '#EF4444' }
  }

  const { title, sub, color } = getMessage()

  return (
    <div
      className="scroll-area animate-fade-in-up"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        padding: '8px 4px',
        overflowY: 'auto',
      }}
    >
      {/* ── Estrellas ── */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
        {starEmojis}
      </div>

      {/* ── Título ── */}
      <div style={{ textAlign: 'center' }}>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '1.8rem',
          fontWeight: 800,
          color,
          margin: 0,
        }}>
          {title}
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: 4 }}>{sub}</p>
      </div>

      {/* ── Estadísticas de sesión ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 12,
        width: '100%',
      }}>
        {[
          { label: 'Precisión', value: `${accuracy}%`, icon: '🎯', color: '#A78BFA' },
          { label: 'Correctas', value: correctCount, icon: '✅', color: '#10B981' },
          { label: 'Errores', value: livesLost, icon: '❌', color: '#EF4444' },
        ].map(({ label, value, icon, color: c }) => (
          <div
            key={label}
            className="glass-card"
            style={{ padding: '14px 10px', textAlign: 'center' }}
          >
            <div style={{ fontSize: '1.4rem' }}>{icon}</div>
            <div style={{ color: c, fontWeight: 800, fontSize: '1.3rem', marginTop: 4 }}>
              {value}
            </div>
            <div style={{ color: '#64748B', fontSize: '0.7rem', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* ── XP ganado ── */}
      <div style={{
        background: 'rgba(245,158,11,0.12)',
        border: '1px solid rgba(245,158,11,0.3)',
        borderRadius: 16,
        padding: '16px 24px',
        textAlign: 'center',
        width: '100%',
      }}>
        <div style={{ color: '#FCD34D', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em' }}>
          XP GANADO
        </div>
        <div className="animate-pop-in" style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '2.5rem',
          fontWeight: 900,
          color: '#F59E0B',
          lineHeight: 1.2,
        }}>
          +{xpReward}
        </div>
        <div style={{ color: '#92400E', fontSize: '0.75rem' }}>
          +{sessionXP} XP de quiz · +{xpReward - sessionXP} XP de completado
        </div>
      </div>

      {/* ── Preguntas falladas (repaso) ── */}
      {wrongAnswers.length > 0 && (
        <div style={{ width: '100%' }}>
          <p style={{
            color: '#94A3B8',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: 10,
            textTransform: 'uppercase',
          }}>
            📚 Repasa lo que fallaste
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {wrongAnswers.map(({ question }, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: 12,
                  padding: '12px 14px',
                }}
              >
                <p style={{ color: '#FCA5A5', fontSize: '0.82rem', margin: 0, fontWeight: 600 }}>
                  ❌ {question.question}
                </p>
                <p style={{ color: '#6EE7B7', fontSize: '0.78rem', margin: '6px 0 0', lineHeight: 1.5 }}>
                  ✅ {question.options[question.correct]}
                </p>
                {question.explanation && (
                  <p style={{ color: '#64748B', fontSize: '0.73rem', margin: '4px 0 0', lineHeight: 1.5 }}>
                    {question.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <button
        id="result-continue-btn"
        className="btn-primary btn-success"
        onClick={onContinue}
        style={{ width: '100%', height: 56, fontSize: '1.05rem', marginTop: 4 }}
      >
        Continuar 🚀
      </button>
    </div>
  )
}
