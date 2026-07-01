import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { useGameEngine } from '../hooks/useGameEngine'
import FlashCard from './FlashCard'
import QuizEngine from './QuizEngine'
import ResultScreen from './ResultScreen'
import {
  HeartsRow,
  ProgressBar,
  ModeChip,
  SessionXPBadge,
  StepCounter,
} from './SessionHUD'

/**
 * LearningEngine — Orquestador completo de una sesión de aprendizaje.
 *
 * Flujo: STUDY (flashcards) → QUIZ → RESULT → LevelComplete
 *
 * @prop {Object} level  - Objeto de nivel del currículo
 * @prop {Object} module - Objeto del módulo padre (para color e icono)
 */
export default function LearningEngine({ level, module: mod }) {
  const navigate = useNavigate()
  const { hearts, loseHeart, completeLevel, isLevelCompleted } = useGame()

  const engine = useGameEngine(level)

  // ── Animación de pérdida de corazón
  const [heartLostAnim, setHeartLostAnim] = useState(false)
  // ── Animación de transición entre modos
  const [modeTransition, setModeTransition] = useState(false)
  // ── XP flotante al acertar
  const [xpFloat, setXpFloat] = useState(false)

  const prevMode = useRef(engine.mode)

  // Detecta transición study → quiz para animar
  useEffect(() => {
    if (prevMode.current !== engine.mode) {
      setModeTransition(true)
      const t = setTimeout(() => setModeTransition(false), 600)
      prevMode.current = engine.mode
      return () => clearTimeout(t)
    }
  }, [engine.mode])

  // Redirige a sin-corazones si se quedan a 0
  useEffect(() => {
    if (hearts <= 0) {
      navigate('/no-hearts')
    }
  }, [hearts, navigate])

  // ─────────────────────────────────────────────
  // HANDLERS
  // ─────────────────────────────────────────────

  const handleWrongAnswer = () => {
    loseHeart()
    setHeartLostAnim(true)
    setTimeout(() => setHeartLostAnim(false), 700)
  }

  /**
   * Bridge: QuizEngine selecciona un índice → lo pasamos a useGameEngine.
   * useGameEngine compara con question.correct y llama onWrongAnswer si falla.
   */
  const handleAnswerSelect = (answerIndex) => {
    const isCorrect = engine.selectAnswer(answerIndex, handleWrongAnswer)
    if (isCorrect) {
      setXpFloat(true)
      setTimeout(() => setXpFloat(false), 1200)
    }
  }

  const handleContinueFromResult = () => {
    const correctCount = level.quiz.length - engine.livesLost
    completeLevel(
      level.id,
      level.xpReward,
      correctCount,
      engine.livesLost
    )
    navigate(`/complete/${level.id}`)
  }

  // ─────────────────────────────────────────────
  // COLORES DEL MÓDULO
  // ─────────────────────────────────────────────

  const color = mod?.color ?? '#6C63FF'

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────

  return (
    <div
      id="learning-engine"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ════════════════════════════════════════
          HEADER — HUD de la sesión
      ════════════════════════════════════════ */}
      <header
        style={{
          padding: '14px 20px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          flexShrink: 0,
        }}
      >
        {/* Botón salir */}
        <button
          id="exit-session-btn"
          onClick={() => navigate(`/module/${mod?.id ?? ''}`)}
          style={{
            background: 'none',
            border: 'none',
            color: '#475569',
            cursor: 'pointer',
            fontSize: '1.2rem',
            padding: '4px',
            lineHeight: 1,
            flexShrink: 0,
          }}
          aria-label="Salir de la sesión"
        >
          ✕
        </button>

        {/* Barra de progreso */}
        <ProgressBar
          percent={engine.progressPercent}
          color={color}
          label={`Progreso del nivel ${level?.title}`}
        />

        {/* Corazones */}
        <HeartsRow current={hearts} max={5} lostOne={heartLostAnim} />
      </header>

      {/* ════════════════════════════════════════
          SUB-HEADER — Modo y contador
      ════════════════════════════════════════ */}
      {engine.mode !== 'result' && (
        <div style={{
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <ModeChip mode={engine.mode} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <StepCounter
              current={engine.currentIndex}
              total={engine.totalItems}
              label={engine.mode === 'study' ? 'Tarjeta' : 'Pregunta'}
            />
            {engine.sessionXP > 0 && <SessionXPBadge xp={engine.sessionXP} />}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════
          XP flotante (animación de acierto)
      ════════════════════════════════════════ */}
      {xpFloat && (
        <div
          className="animate-xp-float"
          style={{
            position: 'absolute',
            top: 80,
            right: 24,
            color: '#FCD34D',
            fontWeight: 800,
            fontSize: '1.1rem',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          +10 XP ⭐
        </div>
      )}

      {/* ════════════════════════════════════════
          BANNER DE TRANSICIÓN study → quiz
      ════════════════════════════════════════ */}
      {modeTransition && engine.mode === 'quiz' && (
        <div
          className="animate-pop-in"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(15,15,35,0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            zIndex: 20,
            backdropFilter: 'blur(8px)',
          }}
        >
          <div style={{ fontSize: '3.5rem' }}>🧠</div>
          <h3 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '1.6rem',
            fontWeight: 800,
            color: '#FCD34D',
          }}>
            ¡Hora del Quiz!
          </h3>
          <p style={{ color: '#94A3B8' }}>
            {level?.quiz?.length} preguntas · {level?.heartsStart} vidas
          </p>
        </div>
      )}

      {/* ════════════════════════════════════════
          CUERPO — Flashcard / Quiz / Resultado
      ════════════════════════════════════════ */}
      <main
        style={{
          flex: 1,
          padding: engine.mode === 'result' ? '16px 20px' : '12px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          overflowY: engine.mode === 'result' ? 'auto' : 'hidden',
        }}
      >
        {/* ── MODO ESTUDIO: Flashcards ── */}
        {engine.mode === 'study' && (
          <FlashCard
            key={`fc-${engine.currentIndex}`}
            card={engine.currentFlashcard}
            isFlipped={engine.isFlipped}
            onFlip={engine.flipCard}
            onNext={engine.nextFlashcard}
            moduleColor={color}
            cardIndex={engine.currentIndex}
          />
        )}

        {/* ── MODO QUIZ ── */}
        {engine.mode === 'quiz' && (
          <QuizEngine
            key={`q-${engine.currentIndex}`}
            question={engine.currentQuestion}
            questionIndex={engine.currentIndex}
            onAnswer={handleAnswerSelect}
            onNext={engine.nextQuestion}
            moduleColor={color}
          />
        )}

        {/* ── MODO RESULTADO ── */}
        {engine.mode === 'result' && (
          <ResultScreen
            sessionXP={engine.sessionXP}
            xpReward={level?.xpReward ?? 0}
            totalQuestions={level?.quiz?.length ?? 0}
            livesLost={engine.livesLost}
            wrongAnswers={engine.wrongAnswers}
            onContinue={handleContinueFromResult}
            moduleColor={color}
          />
        )}
      </main>
    </div>
  )
}
