import { useState, type FormEvent } from 'react'
import { trilhas, avisos } from '../data/curso'
import { salvarLead } from '../lib/supabase'

const WHATS = import.meta.env.VITE_WHATSAPP as string | undefined

const PASSOS = [
  { t: 'Plano diário', d: 'Ciclo semanal de 2h/dia: você abre o app e sabe o que estudar, sem decidir nada.' },
  { t: 'Resumos por matéria', d: 'Conteúdo da base escrito em linguagem simples, a partir de fontes oficiais.' },
  { t: 'Questões de fixação', d: 'Marque o que já fez e acompanhe sua sequência de dias estudados.' },
  { t: 'Radar de editais', d: 'PM, PP e GCM no RN, PB, PE e CE, com status e prazos atualizados.' },
]

const FAQ = [
  ['Serve para quem está começando do zero?', 'Sim. O curso nasce de quem também está começando: linguagem de iniciante, base geral e um ciclo semanal simples.'],
  ['Qual o preço e quando lança?', 'Ainda não foi definido. Quem entra na lista de espera é avisado primeiro, antes de qualquer divulgação.'],
  ['Garante aprovação?', 'Não. Ninguém honesto garante. O que o curso entrega é método, constância e acompanhamento.'],
  ['Como será a correção das questões?', 'O formato de correção ainda está sendo definido. Quem entra na lista de espera acompanha essa definição.']
]

export default function Landing() {
  const [nome, setNome] = useState('')
  const [contato, setContato] = useState('')
  const [concurso, setConcurso] = useState('GCM Natal')
  const [estado, setEstado] = useState<'form' | 'enviando' | 'ok' | 'pendente'>('form')

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setEstado('enviando')
    const r = await salvarLead({ nome: nome.trim(), contato: contato.trim(), concurso })
    setEstado(r === 'enviado' ? 'ok' : 'pendente')
  }

  return (
    <div className="landing">
      <section className="hero">
        <span className="tag">🚨 Curso preparatório · lista de espera aberta</span>
        <h1>Sua aprovação em concurso policial começa com um plano simples, todo dia.</h1>
        <p className="hero-sub">
          Método do zero para <strong>GCM, Polícia Penal e PM</strong>: plano de 2h/dia,
          questões comentadas e simulado semanal. Feito por quem estuda junto com você.
        </p>
        <div className="hero-cta">
          <a className="btn" href="#lista">Quero entrar na lista de espera</a>
          <a className="btn btn-sec" href="#/app">Abrir o Radar grátis →</a>
        </div>
      </section>

      <section>
        <h2 className="titulo-secao">Como funciona</h2>
        <div className="grade">
          {PASSOS.map((p, i) => (
            <div key={p.t} className="glass">
              <span className="dia">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p className="muted">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="titulo-secao">Trilhas</h2>
        <div className="grade">
          {trilhas.map((t) => (
            <div key={t.id} className="glass">
              <h3>{t.nome}</h3>
              <p className="muted">{t.descricao}</p>
              <p className="tag-mercado">{t.vagas}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="lista" className="glass destaque">
        <h2>Entre na lista de espera</h2>
        <p className="muted">Você é avisado primeiro sobre preço, data e condição de lançamento.</p>
        {estado === 'ok' || estado === 'pendente' ? (
          <p className="ok-msg">
            ✅ Valeu, {nome.split(' ')[0]}! Você está na lista.
            {estado === 'pendente' && ' (salvo neste aparelho; reenviamos assim que houver conexão)'}
          </p>
        ) : (
          <form className="form-lead" onSubmit={enviar}>
            <input required minLength={2} placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            <input required minLength={5} placeholder="WhatsApp ou e-mail" value={contato} onChange={(e) => setContato(e.target.value)} />
            <select value={concurso} onChange={(e) => setConcurso(e.target.value)} aria-label="Concurso de interesse">
              {['GCM Natal', 'Polícia Penal PB', 'Polícia Penal PE', 'PM PE', 'Outro / ainda não sei'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <button className="btn" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Enviando…' : 'Entrar na lista'}
            </button>
          </form>
        )}
        {WHATS && (
          <p className="pequeno">
            Prefere conversar? <a href={`https://wa.me/${WHATS}?text=Quero%20saber%20do%20curso`} target="_blank" rel="noreferrer">Chame no WhatsApp</a>
          </p>
        )}
      </section>

      <section>
        <h2 className="titulo-secao">Perguntas frequentes</h2>
        <div className="lista-materias">
          {FAQ.map(([q, a]) => (
            <details key={q} className="glass faq">
              <summary>{q}</summary>
              <p className="muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="rodape">
        {avisos.slice(0, 2).map((a) => (
          <p key={a}>{a}</p>
        ))}
        <p>
          <a href="/privacidade.html">Política de Privacidade</a> ·{' '}
          <a href="/termos.html">Termos de Serviço</a>
        </p>
      </footer>
    </div>
  )
}
