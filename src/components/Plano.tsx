import { useLocalState, hojeISO, calcularStreak } from '../lib/useLocalState'
import { alvo, cicloSemanal, marcos, missao1, taf } from '../data/plano'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

export default function Plano() {
  const [dias, setDias] = useLocalState<string[]>('radar:dias-estudados', [])
  const hoje = hojeISO()
  const feito = dias.includes(hoje)
  const streak = calcularStreak(dias)
  const semana = dias.filter((d) => Date.now() - new Date(d + 'T12:00').getTime() < 7 * 86_400_000).length
  const toggle = () => setDias(feito ? dias.filter((d) => d !== hoje) : [...dias, hoje])

  return (
    <section>
      <div className="glass progresso">
        <div>
          <h3>🔥 {streak} {streak === 1 ? 'dia' : 'dias'} seguidos</h3>
          <p className="muted">{semana}/7 dias estudados nesta semana · {dias.length} no total</p>
        </div>
        <button className={feito ? 'btn btn-sec' : 'btn'} onClick={toggle}>
          {feito ? '✅ Estudei hoje (desfazer)' : 'Marcar: estudei hoje'}
        </button>
      </div>

      <div className="glass destaque">
        <span className="tag">🎯 {alvo.concurso}</span>
        <h2>Plano de estudos — 2h/dia, do zero</h2>
        <p>{alvo.descricao}</p>
        <p>
          <strong>{alvo.expectativa}</strong> · {alvo.nivel}
        </p>
        <p className="muted">{alvo.ultimoConcurso}</p>
        <ul className="notas">
          {alvo.descartados.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </div>

      <h3 className="titulo-secao">Ciclo semanal</h3>
      <div className="grade ciclo">
        {cicloSemanal.map((d) => (
          <div key={d.dia} className="glass card-dia">
            <span className="dia">{d.dia}</span>
            <p>{d.materia}</p>
          </div>
        ))}
      </div>

      <div className="grade duas-colunas">
        <div className="glass">
          <h3>💪 TAF — {taf.frequencia}</h3>
          <p>{taf.descricao}</p>
        </div>
        <div className="glass">
          <h3>🗓️ Marcos</h3>
          <ul className="marcos">
            {marcos.map((m) => (
              <li key={m.dias}>
                <strong>{m.dias} dias:</strong> {m.meta}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="titulo-secao">{missao1.titulo}</h3>
      <p className="muted">{missao1.subtitulo}</p>
      <div className="grade blocos">
        {missao1.blocos.map((b) => (
          <div key={b.titulo} className="glass">
            <h4>
              {b.titulo} <span className="muted">· {b.duracao}</span>
            </h4>
            <p>{b.descricao}</p>
          </div>
        ))}
      </div>

      <div className="glass questoes">
        <h4>Questões da Missão 1</h4>
        <p className="muted">
          Responda no chat com o Robson no formato "1-A, 2-C..." — ele corrige e
          explica cada uma. Não há gabarito aqui de propósito.
        </p>
        <ol className="lista-questoes">
          {missao1.questoes.map((q) => (
            <li key={q.numero}>
              <p className="enunciado">{q.enunciado}</p>
              <ol className="alternativas" type="A">
                {q.alternativas.map((alt, i) => (
                  <li key={i}>
                    <span className="letra">{LETRAS[i]})</span> {alt}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
