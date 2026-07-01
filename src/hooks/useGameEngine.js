import { useState, useCallback } from 'react'

/**
 * useGameEngine — Hook que gestiona el estado de UNA sesión de aprendizaje.
 * Controla la transición entre modo STUDY (flashcards) y modo QUIZ.
 *
 * @param {Object} level - Objeto de nivel del currículo ({ flashcards, quiz, ... })
 * @returns Objeto con estado y acciones de la sesión activa
 */
export function useGameEngine(level) {
  // ── Modo actual: 'study' | 'quiz' | 'result'
  const [mode, setMode] = useState('study')

  // ── Índice de la tarjeta o pregunta actual
  const [currentIndex, setCurrentIndex] = useState(0)

  // ── ¿Está la flashcard volteada?
  const [isFlipped, setIsFlipped] = useState(false)

  // ── Respuesta seleccionada en el quiz (null = sin responder)
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  // ── Respuestas incorrectas en esta sesión (para mostrar en resultado)
  const [wrongAnswers, setWrongAnswers] = useState([])

  // ── XP ganado en esta sesión
  const [sessionXP, setSessionXP] = useState(0)

  // ── Vidas perdidas en esta sesión
  const [livesLost, setLivesLost] = useState(0)

  const flashcards = level?.flashcards ?? []
  const quiz = level?.quiz ?? []
  const totalItems = mode === 'study' ? flashcards.length : quiz.length

  // ─────────────────────────────────────────────
  // ACCIONES DE FLASHCARD
  // ─────────────────────────────────────────────

  /** Voltea la tarjeta actual */
  const flipCard = useCallback(() => {
    setIsFlipped((prev) => !prev)
  }, [])

  /** Avanza a la siguiente flashcard o transiciona al quiz */
  const nextFlashcard = useCallback(() => {
    setIsFlipped(false)
    setTimeout(() => {
      if (currentIndex + 1 >= flashcards.length) {
        // Terminamos todas las flashcards → iniciar quiz
        setCurrentIndex(0)
        setMode('quiz')
      } else {
        setCurrentIndex((prev) => prev + 1)
      }
    }, 150) // pequeño delay para que la animación de flip termine
  }, [currentIndex, flashcards.length])

  // ─────────────────────────────────────────────
  // ACCIONES DE QUIZ
  // ─────────────────────────────────────────────

  /**
   * Selecciona una respuesta del quiz.
   * @param {number} answerIndex - Índice de la opción elegida
   * @param {Function} onWrongAnswer - Callback si la respuesta es incorrecta (para restar vida)
   * @returns {boolean} - true si correcta, false si incorrecta
   */
  const selectAnswer = useCallback(
    (answerIndex, onWrongAnswer) => {
      if (selectedAnswer !== null) return // Ya respondida
      setSelectedAnswer(answerIndex)

      const question = quiz[currentIndex]
      const isCorrect = answerIndex === question.correct

      if (isCorrect) {
        // +10 XP por pregunta correcta
        setSessionXP((prev) => prev + 10)
      } else {
        setWrongAnswers((prev) => [...prev, { question, selectedIndex: answerIndex }])
        setLivesLost((prev) => prev + 1)
        onWrongAnswer?.()
      }

      return isCorrect
    },
    [selectedAnswer, quiz, currentIndex]
  )

  /** Avanza a la siguiente pregunta o finaliza el quiz */
  const nextQuestion = useCallback(() => {
    setSelectedAnswer(null)
    if (currentIndex + 1 >= quiz.length) {
      setMode('result')
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }, [currentIndex, quiz.length])

  // ─────────────────────────────────────────────
  // RESETEAR SESIÓN
  // ─────────────────────────────────────────────

  const resetSession = useCallback(() => {
    setMode('study')
    setCurrentIndex(0)
    setIsFlipped(false)
    setSelectedAnswer(null)
    setWrongAnswers([])
    setSessionXP(0)
    setLivesLost(0)
  }, [])

  // ─────────────────────────────────────────────
  // PROGRESO VISUAL
  // ─────────────────────────────────────────────

  const progressPercent =
    totalItems > 0 ? Math.round((currentIndex / totalItems) * 100) : 0

  return {
    // Estado
    mode,
    currentIndex,
    isFlipped,
    selectedAnswer,
    wrongAnswers,
    sessionXP,
    livesLost,
    progressPercent,
    totalItems,
    // Items activos
    currentFlashcard: flashcards[currentIndex] ?? null,
    currentQuestion: quiz[currentIndex] ?? null,
    // Acciones
    flipCard,
    nextFlashcard,
    selectAnswer,
    nextQuestion,
    resetSession,
  }
}
