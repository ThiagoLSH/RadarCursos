import { useEffect, useState } from 'react'

/** useState persistido em localStorage. */
export function useLocalState<T>(key: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : inicial
    } catch {
      return inicial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(valor))
    window.dispatchEvent(new CustomEvent('radar:local-change', { detail: key }))
  }, [key, valor])
  // Atualiza quando o sync com o Supabase troca o valor guardado.
  useEffect(() => {
    const f = (e: Event) => {
      if ((e as CustomEvent).detail !== key) return
      const raw = localStorage.getItem(key)
      if (raw && raw !== JSON.stringify(valor)) setValor(JSON.parse(raw) as T)
    }
    window.addEventListener('radar:remote-change', f)
    return () => window.removeEventListener('radar:remote-change', f)
  }, [key, valor])
  return [valor, setValor] as const
}

export const hojeISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Dias corridos consecutivos estudados, terminando hoje (ou ontem). */
export function calcularStreak(dias: string[]): number {
  const set = new Set(dias)
  const d = new Date()
  if (!set.has(hojeISO())) d.setDate(d.getDate() - 1)
  let n = 0
  for (;;) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    if (!set.has(iso)) break
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
