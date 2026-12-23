import { useEffect, useState } from 'react'

/** useState conservé dans localStorage. Fonctionne aussi si le stockage est bloqué. */
export function useStored<T>(key: string, initial: T, isValid: (v: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return isValid(saved) ? (saved as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* stockage indisponible : l'état reste en mémoire */
    }
  }, [key, value])
  return [value, setValue] as const
}
