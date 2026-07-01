import { useState, useEffect } from 'react'

/**
 * useLocalStorage — Hook genérico para persistir estado en localStorage.
 * Serializa/deserializa JSON automáticamente.
 *
 * @param {string} key - Clave del localStorage
 * @param {*} initialValue - Valor inicial si no existe en storage
 * @returns {[value, setValue]} - Tupla igual que useState
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`[useLocalStorage] Error reading key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      // Permite pasar una función actualizadora (como en setState)
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`[useLocalStorage] Error writing key "${key}":`, error)
    }
  }

  // Sincroniza entre pestañas del mismo navegador
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue))
        } catch {
          // silencioso
        }
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key])

  return [storedValue, setValue]
}
