import { useState, useEffect } from 'react'

/**
 * AnswerOption — Botón de respuesta individual con animación de feedback.
 */
function AnswerOption({ text, index, state, disabled, onClick }) {
  // state: 'idle' | 'correct' | 'wrong' | 'reveal'
  const isCorrect = state === 'correct'
  const isWrong   = state === 'wrong'
  const isReveal  = state === 'reveal'   // Opción correcta revelada tras fallo del usuario

  const bgColor = isCorrect ? 'rgba(16,185,129,0.18)'
    : isWrong   ? 'rgba(239,68,68,0.18)'
    : isReveal  ? 'rgba(16,185,129,0.10)'
    : 'rgba(255,255,255,0.04)'

  const borderColor = isCorrect ? '#10B981'
    : isWrong   ? '#EF4444'
    : isReveal  ? '#10B98166'
    : 'rgba(255,255,255,0.10)'

  const textColor = isCorrect ? '#34D399'
    : isWrong   ? '#F87171'
    : isReveal  ? '#6EE7B7'
    : '#CBD5E1'

  const icon = isCorrect ? '✅' : isWrong ? '❌' : isReveal ? '💡' : null

  const letters = ['A', 'B', 'C', 'D']

  return (
    <button
      id={`answer-option-${index}`}
      disabled={disabled}
      onClick={onClick}
      className={isWrong ? 'animate-shake' : ''}
      style={{
        width: '100%',
        background: bgColor,
        border: `2px solid ${borderColor}`,
        borderRadius: 16,
        padding: '14px 18px',
        cursor: disabled ? 'default' : 'pointer',
        textAlign: 'left',
        transition: 'all 0.25s ease',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        transform: !disabled && state === 'idle' ? undefined : undefined,
      }}
      onMouseEnter={(e) => {
        if (!disabled && state === 'idle') {
          e.currentTarget.style.background = 'rgba(108,99,255,0.12)'
          e.currentTarget.style.borderColor = 'rgba(108,99,255,0.4)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && state === 'idle') {
          e.currentTarget.style.background = bgColor
          e.currentTarget.style.borderColor = borderColor
          e.currentTarget.style.transform = 'none'
        }
      }}
    >
      {/* Letra indicadora */}
      <span style={{
        minWidth: 32, height: 32,
        borderRadius: '50%',
        background: isCorrect ? '#10B981' : isWrong ? '#EF4444' : 'rgba(255,255,255,0.08)',
        color: (isCorrect || isWrong) ? 'white' : '#94A3B8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.8rem',
        fontWeight: 700,
        flexShrink: 0,
        transition: 'all 0.25s ease',
      }}>
        {icon ?? letters[index]}
      </span>

      {/* Texto */}
      <span style={{
        color: textColor,
        fontSize: '0.92rem',
        fontWeight: state !== 'idle' ? 600 : 400,
        lineHeight: 1.45,
        transition: 'color 0.25s ease',
      }}>
        {text}
      </span>
    </button>
  )
}

// ─────────────────────────────────────────────────────────────

/**
 * ExplanationBubble — Burbuja de explicación tras responder.
 */
function ExplanationBubble({ text, isCorrect }) {
  return (
    <div
      className="animate-fade-in-up"
      style={{
        background: isCorrect ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.10)',
        border: `1px solid ${isCorrect ? '#10B98155' : '#EF444455'}`,
        borderRadius: 14,
        padding: '14px 18px',
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
      }}
    >
      <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{isCorrect ? '🧠' : '📚'}</span>
      <p style={{
        color: isCorrect ? '#6EE7B7' : '#FCA5A5',
        fontSize: '0.85rem',
        lineHeight: 1.6,
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────

/**
 * QuizEngine — Motor completo de preguntas de 4 opciones.
 *
 * @prop {Object}   question      - { question, options[], correct, explanation }
 * @prop {Function} onAnswer      - Callback(isCorrect: boolean) al responder
 * @prop {Function} onNext        - Callback al pulsar "Siguiente"
 * @prop {string}   moduleColor
 * @prop {number}   questionIndex - Para resetear estado al cambiar pregunta
 */
export default function QuizEngine({ question, onAnswer, onNext, moduleColor = '#6C63FF', questionIndex = 0 }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isCorrect, setIsCorrect]         = useState(null)
  const [shakeKey, setShakeKey]           = useState(0)

  // Reset al cambiar de pregunta
  useEffect(() => {
    setSelectedIndex(null)
    setIsCorrect(null)
  }, [questionIndex])

  if (!question) return null

  const answered = selectedIndex !== null

  const handleSelect = (idx) => {
    if (answered) return
    const correct = idx === question.correct
    setSelectedIndex(idx)
    setIsCorrect(correct)
    if (!correct) setShakeKey((k) => k + 1)
    // Notifica al padre con el índice elegido para que el engine gestione XP/vidas
    onAnswer?.(idx)
  }

  // Determina el estado visual de cada opción
  const getOptionState = (idx) => {
    if (!answered) return 'idle'
    if (idx === question.correct) return 'correct'
    if (idx === selectedIndex && !isCorrect) return 'wrong'
    return 'idle'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minHeight: 0 }}>

      {/* ── Pregunta ── */}
      <div
        className="glass-card animate-fade-in-up"
        style={{
          padding: '20px 22px',
          borderTop: `3px solid ${moduleColor}`,
        }}
      >
        <p style={{
          color: '#E2E8F0',
          fontSize: '1rem',
          fontWeight: 600,
          lineHeight: 1.6,
          margin: 0,
        }}>
          {question.question}
        </p>
      </div>

      {/* ── Opciones ── */}
      <div
        key={shakeKey}
        style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflowY: 'auto' }}
      >
        {question.options.map((opt, idx) => (
          <AnswerOption
            key={idx}
            index={idx}
            text={opt}
            state={getOptionState(idx)}
            disabled={answered}
            onClick={() => handleSelect(idx)}
          />
        ))}
      </div>

      {/* ── Explicación + Siguiente (tras responder) ── */}
      {answered && (
        <div
          className="animate-fade-in-up"
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          {question.explanation && (
            <ExplanationBubble text={question.explanation} isCorrect={isCorrect} />
          )}

          <button
            id="quiz-next-btn"
            className={`btn-primary ${isCorrect ? 'btn-success' : ''}`}
            onClick={onNext}
            style={{ width: '100%', height: 52, fontSize: '1rem' }}
          >
            {isCorrect ? '¡Correcto! Siguiente →' : 'Continuar →'}
          </button>
        </div>
      )}
    </div>
  )
}
