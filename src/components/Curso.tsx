import { useState } from 'react'
import BotaoSimbionte from './BotaoSimbionte'
import { materias } from '../data/estudar'
import { FORMATOS, montarPrompt, type Formato } from '../lib/promptEstudo'
import { gerarConteudo } from '../lib/gerarConteudo'
import { supabase } from '../lib/supabase'
import { useSession } from '../lib/useSession'
import MarkdownSimples from './MarkdownSimples'
import {
  avisos,
  decisoesPendentes,
  mercados,
  fontesDeConteudo,
  metodoConteudo,
  publicoAlvo,
  trilhas,
} from '../data/curso'

export default function Curso() {
  const [mat, setMat] = useState(materias[0].id)
  const [tema, setTema] = useState('__livre__')
  const [formato, setFormato] = useState<Formato>('aula')
  const [prompt, setPrompt] = useState('')
  const [copiado, setCopiado] = useState<'' | 'prompt' | 'conteudo'>('')
  const [carregando, setCarregando] = useState(false)
  const [conteudo, setConteudo] = useState('')
  const [aviso, setAviso] = useState('')
  const [erro, setErro] = useState('')
  const [restantes, setRestantes] = useState<number | null>(null)
  const { session } = useSession()
  const materia = materias.find((m) => m.id === mat)!

  async function gerar() {
    setPrompt(montarPrompt(materia, tema, formato))
    setCopiado('')
    setErro('')
    setAviso('')
    // Sem login (ou sem Supabase): mostra só o prompt, como antes.
    if (!supabase || !session) {
      setConteudo('')
      setAviso('Entre na sua conta (botão 👤 no topo) para gerar o conteúdo direto aqui. Por enquanto, use o prompt abaixo no Claude.')
      return
    }
    setCarregando(true)
    setConteudo('')
    try {
      const r = await gerarConteudo(mat, tema, formato)
      setConteudo(r.conteudo)
      setRestantes(r.restantes)
      if (r.cortado) setAviso('O texto foi cortado por ser muito longo. Escolha um tema mais específico.')
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não consegui gerar agora.')
    } finally {
      setCarregando(false)
    }
  }
  async function copiar(texto: string, qual: 'prompt' | 'conteudo') {
    await navigator.clipboard.writeText(texto)
    setCopiado(qual)
  }

  return (
    <section>
      <div className="glass destaque">
        <span className="tag">🚧 Planejamento — preço e lançamento a definir</span>
        <h2>Curso preparatório — do zero</h2>
        <p>
          <strong>{publicoAlvo.titulo}.</strong> {publicoAlvo.descricao}
        </p>
      </div>

      <h3 className="titulo-secao">Gerar conteúdo de estudo</h3>
      <div className="palco">
        <div className="palco-campos">
        <label className="campo">
          Matéria
          <select value={mat} onChange={(e) => { setMat(e.target.value); setTema('__livre__') }}>
            {materias.map((m) => (
              <option key={m.id} value={m.id}>{m.nome}</option>
            ))}
          </select>
        </label>
        <label className="campo">
          Tema
          <select value={tema} onChange={(e) => setTema(e.target.value)}>
            <option value="__livre__">Matéria inteira (o que mais cai)</option>
            {(materia.licoes ?? []).map((l) => (
              <option key={l.titulo} value={l.titulo.replace(/^\d+\.\s*/, '')}>{l.titulo}</option>
            ))}
          </select>
        </label>
        <label className="campo">
          Formato
          <select value={formato} onChange={(e) => setFormato(e.target.value as Formato)}>
            {FORMATOS.map((f) => (
              <option key={f.id} value={f.id}>{f.rotulo}</option>
            ))}
          </select>
        </label>
        </div>
        <div className="palco-botao">
          <BotaoSimbionte onClick={gerar} disabled={carregando}>{carregando ? 'Gerando…' : 'Gerar conteúdo de estudo'}</BotaoSimbionte>
        </div>
        <div className="palco-saida" aria-live="polite">
          {carregando && <p className="gerando">Gerando seu conteúdo… leva uns 30 a 60 segundos.</p>}
          {erro && <p className="erro-msg">{erro}</p>}
          {aviso && <p className="pequeno muted">{aviso}</p>}
          {conteudo && (
            <div className="conteudo-gerado">
              <MarkdownSimples texto={conteudo} />
              <div className="prompt-acoes">
                <button className="btn" onClick={() => copiar(conteudo, 'conteudo')}>
                  {copiado === 'conteudo' ? '✅ Copiado!' : 'Copiar conteúdo'}
                </button>
              </div>
              <p className="pequeno muted">
                Gerado por IA a partir de fontes públicas. Confira com o texto oficial antes de usar ou publicar.
                {restantes !== null && ` Restam ${restantes} gerações hoje.`}
              </p>
            </div>
          )}
          {prompt && (
            <details className="prompt-saida">
              <summary>Ver o prompt (para usar direto no Claude)</summary>
              <textarea readOnly value={prompt} aria-label="Prompt gerado" />
              <div className="prompt-acoes">
                <button className="btn" onClick={() => copiar(prompt, 'prompt')}>
                  {copiado === 'prompt' ? '✅ Copiado!' : 'Copiar prompt'}
                </button>
                <a className="btn" target="_blank" rel="noreferrer" href={`https://claude.ai/new?q=${encodeURIComponent(prompt)}`}>Abrir no Claude</a>
              </div>
            </details>
          )}
        </div>
      </div>

      <h3 className="titulo-secao">{metodoConteudo.titulo}</h3>
      <div className="grade duas-colunas">
        <div className="glass">
          <p>{metodoConteudo.descricao}</p>
          <ol className="notas">
            {metodoConteudo.passos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
        <div className="glass">
          <h4>Fontes que usamos</h4>
          <ul className="notas">
            {fontesDeConteudo.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="titulo-secao">Trilhas — base comum + escolha do lado</h3>
      <div className="grade">
        {trilhas.map((t) => (
          <article key={t.id} className="glass">
            <h4>{t.nome}</h4>
            <p>{t.descricao}</p>
            <p className="muted">{t.vagas}</p>
          </article>
        ))}
      </div>

      <h3 className="titulo-secao">Mercados com prova pela frente</h3>
      <div className="grade">
        {mercados.map((m) => (
          <article key={m.concurso} className="glass">
            <h4>{m.concurso}</h4>
            <p>{m.motivo}</p>
          </article>
        ))}
      </div>

      <div className="grade duas-colunas">
        <div className="glass">
          <h3>✅ Decisões pendentes</h3>
          <ul className="notas">
            {decisoesPendentes.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="glass">
          <h3>⚠️ Regras do curso</h3>
          <ul className="notas">
            {avisos.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
