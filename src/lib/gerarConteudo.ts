import { FunctionsHttpError } from '@supabase/supabase-js'
import { supabase } from './supabase'
import type { Formato } from './promptEstudo'

export interface Geracao {
  conteudo: string
  cortado: boolean
  restantes: number
}

/** Chama a Edge Function `gerar-conteudo` (a chave da Claude fica só no servidor). */
export async function gerarConteudo(materia: string, tema: string, formato: Formato): Promise<Geracao> {
  if (!supabase) throw new Error('O login ainda não está configurado.')
  const { data, error } = await supabase.functions.invoke('gerar-conteudo', {
    body: { materia, tema, formato },
  })
  if (error) {
    if (error instanceof FunctionsHttpError) {
      const corpo = await error.context.json().catch(() => null)
      throw new Error(corpo?.erro ?? 'Não consegui gerar agora. Tente novamente.')
    }
    throw new Error('Sem conexão com o servidor. Tente novamente.')
  }
  return data as Geracao
}
