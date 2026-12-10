import { useEffect } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'

const K_DIAS = 'radar:dias-estudados'
const K_FEITAS = 'radar:questoes-feitas'
const ler = (k: string): string[] => JSON.parse(localStorage.getItem(k) ?? '[]')
const uniao = (a: string[], b: string[]) => [...new Set([...a, ...b])].sort()

/** No login: junta o progresso local com o da nuvem. Depois: envia cada mudança (debounce). */
export function useSyncProgresso(session: Session | null) {
  const uid = session?.user.id
  useEffect(() => {
    if (!supabase || !uid) return
    let cancelado = false
    let timer: number | undefined

    const enviar = () =>
      supabase!.from('progresso').upsert({
        user_id: uid,
        dias: ler(K_DIAS),
        questoes_feitas: ler(K_FEITAS),
        atualizado_em: new Date().toISOString(),
      })

    ;(async () => {
      const { data } = await supabase!.from('progresso').select('dias, questoes_feitas').eq('user_id', uid).maybeSingle()
      if (cancelado) return
      const dias = uniao(ler(K_DIAS), data?.dias ?? [])
      const feitas = uniao(ler(K_FEITAS), data?.questoes_feitas ?? [])
      localStorage.setItem(K_DIAS, JSON.stringify(dias))
      localStorage.setItem(K_FEITAS, JSON.stringify(feitas))
      window.dispatchEvent(new CustomEvent('radar:remote-change', { detail: K_DIAS }))
      window.dispatchEvent(new CustomEvent('radar:remote-change', { detail: K_FEITAS }))
      await enviar()
    })()

    const onLocal = (e: Event) => {
      const k = (e as CustomEvent).detail
      if (k !== K_DIAS && k !== K_FEITAS) return
      window.clearTimeout(timer)
      timer = window.setTimeout(enviar, 1500)
    }
    window.addEventListener('radar:local-change', onLocal)
    return () => {
      cancelado = true
      window.clearTimeout(timer)
      window.removeEventListener('radar:local-change', onLocal)
    }
  }, [uid])
}
