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
  return (
    <section>
      <div className="glass destaque">
        <span className="tag">🚧 Planejamento — preço e lançamento a definir</span>
        <h2>Curso preparatório — do zero</h2>
        <p>
          <strong>{publicoAlvo.titulo}.</strong> {publicoAlvo.descricao}
        </p>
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
