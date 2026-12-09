import { useState } from 'react'
import { materias } from '../data/estudar'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

export default function Estudar() {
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

                  <h4>O que mais cai</h4>
                  <ul className="chips-lista">
                    {m.oQueMaisCai.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4>Questões de fixação</h4>
                  <ol className="lista-questoes">
                    {m.questoes.map((q) => (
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
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
