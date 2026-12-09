import { useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { entrarComEmail, entrarComGoogle, sair } from '../lib/useSession'

export default function Conta({ session }: { session: Session | null }) {
  const [aberto, setAberto] = useState(false)
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  if (!supabase) return null

  if (session)
    return (
      <span className="conta">
        <span className="muted pequeno">☁️ Sincronizado · {session.user.email}</span>
        <button className="chip" onClick={() => sair()}>Sair</button>
      </span>
    )

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const { error } = await entrarComEmail(email.trim())
    setMsg(error ? 'Não consegui enviar o link. Tente de novo.' : '📩 Link enviado! Abra o e-mail neste aparelho.')
  }

  return (
    <span className="conta">
      <button className="chip" onClick={() => setAberto(!aberto)}>👤 Entrar</button>
      {aberto && (
        <div className="glass conta-pop">
          <p className="muted pequeno">Entre para salvar seu progresso na nuvem e usar em qualquer aparelho.</p>
          <button className="btn" onClick={() => entrarComGoogle()}>Entrar com Google</button>
          <form onSubmit={enviar} className="form-lead">
            <input type="email" required placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-sec">Receber link por e-mail</button>
          </form>
          {msg && <p className="pequeno">{msg}</p>}
        </div>
      )}
    </span>
  )
}
