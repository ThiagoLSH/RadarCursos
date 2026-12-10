import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Null quando o Supabase não está configurado (app segue funcionando offline/local). */
/**
 * PKCE: o retorno do login chega como `?code=...` (query), antes do `#/app`.
 * No fluxo implícito o token vinha como `#/app#access_token=...`, que o
 * Supabase não consegue ler por causa do roteamento com hash.
 */
export const supabase =
  url && key
    ? createClient(url, key, {
        auth: { flowType: 'pkce', detectSessionInUrl: true },
      })
    : null

export interface Lead {
  nome: string
  contato: string
  concurso: string
}

const FILA_KEY = 'radar:leads-pendentes'

/** Salva o lead no Supabase; sem config/rede, guarda local e reenvia depois. */
export async function salvarLead(lead: Lead): Promise<'enviado' | 'pendente'> {
  if (supabase) {
    const { error } = await supabase.from('leads').insert(lead)
    if (!error) return 'enviado'
  }
  const fila: Lead[] = JSON.parse(localStorage.getItem(FILA_KEY) ?? '[]')
  fila.push(lead)
  localStorage.setItem(FILA_KEY, JSON.stringify(fila))
  return 'pendente'
}

export async function reenviarLeadsPendentes() {
  if (!supabase) return
  const fila: Lead[] = JSON.parse(localStorage.getItem(FILA_KEY) ?? '[]')
  if (!fila.length) return
  const { error } = await supabase.from('leads').insert(fila)
  if (!error) localStorage.removeItem(FILA_KEY)
}
