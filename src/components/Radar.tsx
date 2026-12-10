import { useMemo, useState } from 'react'
import { atualizadoEm, editais, type StatusEdital } from '../data/editais'
import { cardPNG, diasAte, resumoEdital } from '../lib/radarUtils'

type Ordem = 'padrao' | 'vagas' | 'prova'
const numVagas = (v: string) => parseInt(v.replace(/\D/g, ''), 10) || 0

async function compartilhar(e: (typeof editais)[number]) {
  const texto = resumoEdital(e)
  const blob = await cardPNG(e)
  const file = new File([blob], `${e.id}.png`, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], text: texto }).catch(() => {})
  } else {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${e.id}.png`
    a.click()
    await navigator.clipboard?.writeText(texto).catch(() => {})
  }
}

const STATUS_CLASS: Record<StatusEdital, string> = {
  'Edital publicado': 'badge-publicado',
  'Banca definida': 'badge-banca',
  'Comissão formada': 'badge-comissao',
  Previsto: 'badge-previsto',
  'Inscrições abertas': 'badge-abertas',
  'Prova aplicada': 'badge-aplicada',
  Realizado: 'badge-realizado',
  Desmentido: 'badge-desmentido',
}

const FILTROS: Array<'Todos' | StatusEdital> = [
  'Todos',
  'Edital publicado',
  'Inscrições abertas',
  'Banca definida',
  'Comissão formada',
  'Previsto',
  'Prova aplicada',
  'Realizado',
  'Desmentido',
]

export default function Radar() {
  const [filtro, setFiltro] = useState<'Todos' | StatusEdital>('Todos')
  const [estado, setEstado] = useState<'Todos' | 'RN' | 'PB' | 'PE' | 'CE'>('Todos')

  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState<Ordem>('padrao')

  const alvo = editais.find((e) => e.alvoPrincipal)

  const lista = useMemo(
    () => {
      const q = busca.trim().toLowerCase()
      const r = editais.filter(
        (e) =>
          (filtro === 'Todos' || e.status === filtro) &&
          (estado === 'Todos' || e.estado === estado) &&
          (!q || `${e.concurso} ${e.orgao} ${e.banca}`.toLowerCase().includes(q)),
      )
      if (ordem === 'vagas') r.sort((a, b) => numVagas(b.vagas) - numVagas(a.vagas))
      if (ordem === 'prova')
        r.sort((a, b) => (diasAte(a.provaData) ?? 9e9) - (diasAte(b.provaData) ?? 9e9))
      return r
    },
    [filtro, estado, busca, ordem],
  )

  return (
    <section>
      {alvo && (
        <div className="glass destaque">
          <span className="tag">🎯 Alvo principal</span>
          <h2>{alvo.concurso}</h2>
          <p>
            {alvo.vagas} · {alvo.nivel} · {alvo.status}
          </p>
          <p className="muted">{alvo.notas[0]}</p>
        </div>
      )}

      <div className="filtros">
        <input
          className="busca"
          type="search"
          placeholder="Buscar concurso, órgão ou banca…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <select className="select-estado" value={ordem} onChange={(e) => setOrdem(e.target.value as Ordem)} aria-label="Ordenar">
          <option value="padrao">Ordem padrão</option>
          <option value="vagas">Mais vagas</option>
          <option value="prova">Prova mais próxima</option>
        </select>
        {FILTROS.map((f) => (
          <button
            key={f}
            className={filtro === f ? 'chip ativo' : 'chip'}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
        <select
          className="select-estado"
          value={estado}
          onChange={(e) =>
            setEstado(e.target.value as 'Todos' | 'RN' | 'PB' | 'PE' | 'CE')
          }
          aria-label="Filtrar por estado"
        >
          <option value="Todos">Todos os estados</option>
          <option value="RN">RN</option>
          <option value="PB">PB</option>
          <option value="PE">PE</option>
          <option value="CE">CE</option>
        </select>
      </div>

      <p className="muted pequeno">
        {lista.length} {lista.length === 1 ? 'edital' : 'editais'} · verificado em{' '}
        {atualizadoEm}
      </p>

      <div className="grade">
        {lista.map((e) => (
          <article key={e.id} className="glass card-edital">
            <div className="card-topo">
              <span className={`badge ${STATUS_CLASS[e.status]}`}>{e.status}</span>
              <span className="estado">{e.estado}</span>
            </div>
            {(() => {
              const dp = diasAte(e.provaData)
              const di = diasAte(e.inscricoesFim)
              return (
                <>
                  {di !== null && di >= 0 && di <= 15 && (
                    <p className="alerta">🔥 Inscrições terminam em {di === 0 ? 'hoje' : `${di} dias`}</p>
                  )}
                  {dp !== null && dp >= 0 && <p className="contagem">⏳ Faltam {dp} dias para a prova</p>}
                </>
              )
            })()}
            <h3>
              {e.concurso}
              {e.alvoPrincipal && <span className="tag-alvo"> alvo</span>}
            </h3>
            <p className="muted">{e.orgao}</p>
            <dl className="dados">
              <div>
                <dt>Vagas</dt>
                <dd>{e.vagas}</dd>
              </div>
              <div>
                <dt>Salário</dt>
                <dd>{e.salario}</dd>
              </div>
              <div>
                <dt>Banca</dt>
                <dd>{e.banca}</dd>
              </div>
              <div>
                <dt>Nível</dt>
                <dd>{e.nivel}</dd>
              </div>
              <div>
                <dt>Inscrições</dt>
                <dd>{e.inscricoes}</dd>
              </div>
              <div>
                <dt>Prova</dt>
                <dd>{e.prova}</dd>
              </div>
              {e.taxa && (
                <div>
                  <dt>Taxa</dt>
                  <dd>{e.taxa}</dd>
                </div>
              )}
            </dl>
            {e.mercadoCurso && !e.alvoPrincipal && (
              <p className="tag-mercado">📈 Mercado do curso</p>
            )}
            <ul className="notas">
              {e.notas.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
            <button className="chip" onClick={() => compartilhar(e)}>📤 Compartilhar card</button>
            {e.fonte && (
              <a href={e.fonte.url} target="_blank" rel="noreferrer" className="fonte">
                ↗ {e.fonte.rotulo}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
