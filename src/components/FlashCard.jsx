import { useState } from 'react'

/**
 * FlashCard — Tarjeta con animación 3D flip (CSS perspective + rotateY).
 * Toca la tarjeta para voltearla. Botón "Siguiente" aparece al ver el reverso.
 *
 * @prop {Object}   card          - { front, back } de la flashcard activa
 * @prop {boolean}  isFlipped     - Estado del volteo (controlado por padre)
 * @prop {Function} onFlip        - Callback al hacer tap en la tarjeta
 * @prop {Function} onNext        - Callback al pulsar "Siguiente"
 * @prop {string}   moduleColor   - Color del módulo para el acento visual
 * @prop {number}   cardIndex     - Índice actual (para key de animación)
 */
export default function FlashCard({ card, isFlipped, onFlip, onNext, moduleColor = '#6C63FF', cardIndex = 0 }) {
  const [showHint, setShowHint] = useState(true)

  // Ocultar hint tras el primer volteo
  const handleFlip = () => {
    setShowHint(false)
    onFlip()
  }

  if (!card) return null

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>

      {/* ── Tarjeta 3D ── */}
      <div
        className="flip-card-container"
        onClick={handleFlip}
        style={{ flex: 1, minHeight: 0 }}
        role="button"
        aria-label={isFlipped ? 'Ver pregunta' : 'Revelar respuesta'}
      >
        <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}
          style={{ height: '100%' }}
        >
          {/* ── FRENTE ── */}
          <div
            className="flip-card-face"
            style={{
              background: 'linear-gradient(145deg, #1A1A3E 0%, #252550 100%)',
              border: `2px solid ${moduleColor}44`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '28px 24px',
              gap: 16,
            }}
          >
            {/* Icono decorativo top */}
            <div style={{
              width: 48, height: 48,
              borderRadius: '50%',
              background: `${moduleColor}22`,
              border: `2px solid ${moduleColor}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem',
            }}>
              🤔
            </div>

            {/* Label */}
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: moduleColor,
              opacity: 0.8,
            }}>
              CONCEPTO
            </span>

            {/* Pregunta */}
            <p style={{
              color: '#E2E8F0',
              fontSize: '1.1rem',
              fontWeight: 600,
              lineHeight: 1.65,
              textAlign: 'center',
              margin: 0,
            }}>
              {card.front}
            </p>

            {/* Hint animado */}
            {showHint && (
              <div style={{
                position: 'absolute',
                bottom: 24,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                color: '#475569',
                fontSize: '0.78rem',
                animation: 'fadeInUp 0.5s ease-out',
              }}>
                <span style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }}>👆</span>
                Toca para ver la respuesta
              </div>
            )}
          </div>

          {/* ── REVERSO ── */}
          <div
            className="flip-card-face flip-card-back"
            style={{
              background: `linear-gradient(145deg, ${moduleColor}18 0%, #1A1A3E 100%)`,
              border: `2px solid ${moduleColor}88`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '28px 24px',
              gap: 16,
            }}
          >
            {/* Icono decorativo top */}
            <div style={{
              width: 48, height: 48,
              borderRadius: '50%',
              background: `${moduleColor}33`,
              border: `2px solid ${moduleColor}66`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem',
            }}>
              💡
            </div>

            {/* Label */}
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: moduleColor,
            }}>
              RESPUESTA
            </span>

            {/* Respuesta */}
            <p style={{
              color: '#E2E8F0',
              fontSize: '0.98rem',
              fontWeight: 400,
              lineHeight: 1.75,
              textAlign: 'center',
              margin: 0,
              overflowY: 'auto',
              maxHeight: '200px',
            }}>
              {card.back}
            </p>
          </div>
        </div>
      </div>

      {/* ── Botón Siguiente (solo visible en reverso) ── */}
      <div style={{
        height: 56,
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        opacity: isFlipped ? 1 : 0,
        transform: isFlipped ? 'translateY(0)' : 'translateY(10px)',
        pointerEvents: isFlipped ? 'auto' : 'none',
      }}>
        <button
          id="flashcard-next-btn"
          className="btn-primary"
          onClick={(e) => { e.stopPropagation(); onNext() }}
          style={{ width: '100%', height: '100%', fontSize: '1rem' }}
        >
          Siguiente →
        </button>
      </div>
    </div>
  )
}
