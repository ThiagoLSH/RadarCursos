import { useState } from 'react'
import { materias } from '../data/estudar'
import { useLocalState } from '../lib/useLocalState'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

export default function Estudar() {
  const [feitas, setFeitas] = useLocalState<string[]>('radar:questoes-feitas', [])
  const [aberta, setAberta] = useState<string | null>('lei-13022')

  return (
    <section>
      <p className="intro">
        Conteúdo teórico da base GCM, matéria por matéria. Clique numa matéria para
        abrir o resumo, o que mais cai e as questões de fixação. A correção é no
        chat com o Robson — sem gabarito aqui.
      </p>

      <div className="lista-materias">
        {materias.map((m) => {
          const isAberta = aberta === m.id
          return (
            <article key={m.id} className="glass materia">
              <button
                className="materia-topo"
                onClick={() => setAberta(isAberta ? null : m.id)}
                aria-expanded={isAberta}
              >
                <span>
                  <strong>{m.nome}</strong>
                  <span className="dia-materia"> · {m.dia}</span>
                </span>
                <span className="seta">{isAberta ? '▲' : '▼'}</span>
              </button>

              {isAberta && (
                <div className="materia-corpo">
                  <p>{m.resumo}</p>
                  {m.fonte && <p className="fonte-texto">Fonte: {m.fonte}</p>}

                  {m.licoes && (
                    <>
                      <h4>Aula</h4>
                      <div className="licoes">
                        {m.licoes.map((l) => (
                          <details key={l.titulo} className="licao">
                            <summary>{l.titulo}</summary>
                            <p>{l.explicacao}</p>
                            <ul className="notas">
                              {l.regras.map((r) => (
                                <li key={r}>{r}</li>
                              ))}
                            </ul>
                            {l.exemplos && (
                              <ul className="exemplos">
                                {l.exemplos.map((x) => (
                                  <li key={x}>{x}</li>
                                ))}
                              </ul>
                            )}
                            {l.pegadinha && <p className="pegadinha">⚠️ {l.pegadinha}</p>}
                          </details>
                        ))}
                      </div>
                    </>
                  )}

                  <h4>O que mais cai</h4>
                  <ul className="chips-lista">
                    {m.oQueMaisCai.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4>
                    Questões de fixação{' '}
                    <span className="muted">
                      · {m.questoes.filter((q) => feitas.includes(`${m.id}:${q.numero}`)).length}/{m.questoes.length} feitas
                    </span>
                  </h4>
                  <ol className="lista-questoes">
                    {m.questoes.map((q) => (
                      <li key={q.numero}>
                        <label className="feita">
                          <input
                            type="checkbox"
                            checked={feitas.includes(`${m.id}:${q.numero}`)}
                            onChange={() => {
                              const k = `${m.id}:${q.numero}`
                              setFeitas(feitas.includes(k) ? feitas.filter((x) => x !== k) : [...feitas, k])
                            }}
                          />{' '}
                          feita
                        </label>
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
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
