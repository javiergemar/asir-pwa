import { createContext, useContext, useCallback, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import curriculum from '../data/asir_curriculum.json'

// ─────────────────────────────────────────────────────────────
// CONSTANTES DEL SISTEMA
// ─────────────────────────────────────────────────────────────

export const MAX_HEARTS = 5
export const HEART_REGEN_HOURS = 4   // Regenera 1 corazón cada 4h
export const XP_PER_LEVEL = 100      // XP necesario para subir de nivel de usuario

// Estado inicial (primer arranque sin datos guardados)
const INITIAL_STATE = {
  // Economía de vidas
  hearts: MAX_HEARTS,
  lastHeartLostAt: null,     // ISO timestamp del último corazón perdido

  // Economía de XP y nivel de usuario
  xp: 0,
  totalXP: 0,                // XP acumulado total (nunca decrece)
  userLevel: 1,

  // Progreso del Skill Tree (Set serializado como Array)
  unlockedLevels: ['PAR-L1'],   // El primer nivel siempre desbloqueado
  completedLevels: [],

  // Racha diaria
  streakDays: 0,
  lastPlayedDate: null,      // YYYY-MM-DD

  // Estadísticas
  totalQuizzesDone: 0,
  totalCorrectAnswers: 0,
  totalWrongAnswers: 0,
}

// ─────────────────────────────────────────────────────────────
// CONTEXT
// ─────────────────────────────────────────────────────────────

const GameContext = createContext(null)

// ─────────────────────────────────────────────────────────────
// PROVIDER
// ─────────────────────────────────────────────────────────────

export function GameProvider({ children }) {
  const [state, setState] = useLocalStorage('asir_game_state', INITIAL_STATE)

  // ── Regeneración automática de corazones (1 cada HEART_REGEN_HOURS horas)
  useEffect(() => {
    if (state.hearts >= MAX_HEARTS || !state.lastHeartLostAt) return

    const interval = setInterval(() => {
      setState((prev) => {
        if (prev.hearts >= MAX_HEARTS) return prev
        const hoursSinceLost =
          (Date.now() - new Date(prev.lastHeartLostAt).getTime()) /
          (1000 * 60 * 60)
        const heartsToRegen = Math.floor(hoursSinceLost / HEART_REGEN_HOURS)
        if (heartsToRegen < 1) return prev
        return {
          ...prev,
          hearts: Math.min(MAX_HEARTS, prev.hearts + heartsToRegen),
          lastHeartLostAt: heartsToRegen > 0 ? new Date().toISOString() : prev.lastHeartLostAt,
        }
      })
    }, 60_000) // Comprueba cada minuto

    return () => clearInterval(interval)
  }, [state.hearts, state.lastHeartLostAt, setState])

  // ── Racha diaria: comprueba si se jugó hoy
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10)
    if (state.lastPlayedDate === today) return

    // Si la última sesión fue ayer, mantiene la racha; si no, la rompe
    const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
    if (state.lastPlayedDate && state.lastPlayedDate !== yesterday) {
      setState((prev) => ({ ...prev, streakDays: 0 }))
    }
  }, [state.lastPlayedDate, setState])

  // ─────────────────────────────────────────────
  // ACCIONES
  // ─────────────────────────────────────────────

  /** Añade XP al jugador. Sube de nivel de usuario si supera XP_PER_LEVEL. */
  const addXP = useCallback(
    (amount) => {
      setState((prev) => {
        const newXP = prev.xp + amount
        const newTotalXP = prev.totalXP + amount
        const newUserLevel = Math.floor(newTotalXP / XP_PER_LEVEL) + 1
        return {
          ...prev,
          xp: newXP,
          totalXP: newTotalXP,
          userLevel: newUserLevel,
        }
      })
    },
    [setState]
  )

  /** Resta un corazón. Registra timestamp para la regeneración. */
  const loseHeart = useCallback(() => {
    setState((prev) => {
      if (prev.hearts <= 0) return prev
      return {
        ...prev,
        hearts: prev.hearts - 1,
        lastHeartLostAt: new Date().toISOString(),
        totalWrongAnswers: prev.totalWrongAnswers + 1,
      }
    })
  }, [setState])

  /** Rellena todos los corazones (usable desde la pantalla de sin-vidas). */
  const refillHearts = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hearts: MAX_HEARTS,
      lastHeartLostAt: null,
    }))
  }, [setState])

  /**
   * Marca un nivel como completado y desbloquea el siguiente en el árbol.
   * @param {string} levelId - ID del nivel completado (ej. 'PAR-L1')
   * @param {number} xpReward - XP a conceder
   * @param {number} correctAnswers - Respuestas correctas de la sesión
   * @param {number} wrongAnswers - Respuestas incorrectas de la sesión
   */
  const completeLevel = useCallback(
    (levelId, xpReward, correctAnswers = 0, wrongAnswers = 0) => {
      setState((prev) => {
        // Evitar duplicar si ya está completado
        const alreadyDone = prev.completedLevels.includes(levelId)

        // Calcular el siguiente nivel a desbloquear
        const nextLevel = getNextLevelId(levelId)
        const newUnlocked = nextLevel && !prev.unlockedLevels.includes(nextLevel)
          ? [...prev.unlockedLevels, nextLevel]
          : prev.unlockedLevels

        const today = new Date().toISOString().slice(0, 10)
        const isNewDay = prev.lastPlayedDate !== today
        const yesterdayDate = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
        const maintainsStreak = prev.lastPlayedDate === yesterdayDate || prev.lastPlayedDate === today

        return {
          ...prev,
          completedLevels: alreadyDone
            ? prev.completedLevels
            : [...prev.completedLevels, levelId],
          unlockedLevels: newUnlocked,
          // XP solo en el primer completado
          xp: alreadyDone ? prev.xp : prev.xp + xpReward,
          totalXP: alreadyDone ? prev.totalXP : prev.totalXP + xpReward,
          userLevel: Math.floor((alreadyDone ? prev.totalXP : prev.totalXP + xpReward) / XP_PER_LEVEL) + 1,
          // Estadísticas
          totalQuizzesDone: prev.totalQuizzesDone + 1,
          totalCorrectAnswers: prev.totalCorrectAnswers + correctAnswers,
          totalWrongAnswers: prev.totalWrongAnswers + wrongAnswers,
          // Racha
          lastPlayedDate: today,
          streakDays: isNewDay && maintainsStreak
            ? prev.streakDays + 1
            : isNewDay
            ? 1
            : prev.streakDays,
        }
      })
    },
    [setState]
  )

  /** Registra el inicio de una sesión (actualiza lastPlayedDate para la racha). */
  const startSession = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10)
    setState((prev) => ({
      ...prev,
      lastPlayedDate: today,
    }))
  }, [setState])

  /** Resetea todo el progreso (para testing / botón "reiniciar" en ajustes). */
  const resetProgress = useCallback(() => {
    setState(INITIAL_STATE)
  }, [setState])

  // ─────────────────────────────────────────────
  // HELPERS DE ESTADO DERIVADO
  // ─────────────────────────────────────────────

  const isLevelUnlocked = useCallback(
    (levelId) => state.unlockedLevels.includes(levelId),
    [state.unlockedLevels]
  )

  const isLevelCompleted = useCallback(
    (levelId) => state.completedLevels.includes(levelId),
    [state.completedLevels]
  )

  const xpProgressPercent = (state.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100

  // ─────────────────────────────────────────────
  // EXPOSE CURRICULUM
  // ─────────────────────────────────────────────

  const getModuleById = (moduleId) =>
    curriculum.modules.find((m) => m.id === moduleId) ?? null

  const getLevelById = (levelId) => {
    for (const mod of curriculum.modules) {
      const lvl = mod.levels.find((l) => l.id === levelId)
      if (lvl) return { level: lvl, module: mod }
    }
    return null
  }

  // ─────────────────────────────────────────────
  // VALOR DEL CONTEXT
  // ─────────────────────────────────────────────

  const value = {
    // Estado
    ...state,
    // Constantes
    MAX_HEARTS,
    // Estado derivado
    xpProgressPercent,
    isLevelUnlocked,
    isLevelCompleted,
    // Acciones
    addXP,
    loseHeart,
    refillHearts,
    completeLevel,
    startSession,
    resetProgress,
    // Datos del currículo
    curriculum,
    getModuleById,
    getLevelById,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

// ─────────────────────────────────────────────────────────────
// HOOK CONSUMIDOR
// ─────────────────────────────────────────────────────────────

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within a <GameProvider>')
  return ctx
}

// ─────────────────────────────────────────────────────────────
// FUNCIÓN AUXILIAR: desbloqueo lineal del árbol
// ─────────────────────────────────────────────────────────────

/**
 * Dado un levelId (ej. 'PAR-L2'), devuelve el siguiente a desbloquear
 * siguiendo el orden del currículo (primero el siguiente nivel del mismo módulo,
 * luego el primer nivel del siguiente módulo por dificultad).
 */
function getNextLevelId(currentLevelId) {
  const allLevels = []
  // Ordenar módulos por dificultad (ascending)
  const sortedModules = [...curriculum.modules].sort((a, b) => a.difficulty - b.difficulty)
  for (const mod of sortedModules) {
    for (const lvl of mod.levels) {
      allLevels.push(lvl.id)
    }
  }
  const idx = allLevels.indexOf(currentLevelId)
  if (idx === -1 || idx + 1 >= allLevels.length) return null
  return allLevels[idx + 1]
}
