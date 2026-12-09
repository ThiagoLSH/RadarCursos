import { useState } from 'react'
import BotaoSimbionte from './BotaoSimbionte'
import { materias } from '../data/estudar'
import { FORMATOS, montarPrompt, type Formato } from '../lib/promptEstudo'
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
  const [copiado, setCopiado] = useState(false)
  const materia = materias.find((m) => m.id === mat)!

  function gerar() {
    setPrompt(montarPrompt(materia, tema, formato))
    setCopiado(false)
  }
  async function copiar() {
    await navigator.clipboard.writeText(prompt)
    setCopiado(true)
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
        <BotaoSimbionte onClick={gerar}>Gerar conteúdo de estudo</BotaoSimbionte>
        {prompt && (
          <div className="prompt-saida">
            <textarea readOnly value={prompt} aria-label="Prompt gerado" />
            <div className="prompt-acoes">
              <button className="btn" onClick={copiar}>{copiado ? '✅ Copiado!' : 'Copiar prompt'}</button>
              <a className="btn" target="_blank" rel="noreferrer" href={`https://claude.ai/new?q=${encodeURIComponent(prompt)}`}>Abrir no Claude</a>
              <a className="btn" target="_blank" rel="noreferrer" href="https://gemini.google.com/app">Abrir o Gemini</a>
            </div>
            <p className="pequeno">No Gemini, cole o prompt copiado. Revise o resultado com a fonte oficial antes de publicar.</p>
          </div>
        )}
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
