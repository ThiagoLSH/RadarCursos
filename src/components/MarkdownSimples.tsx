import type { ReactNode } from 'react'

/** Renderizador mínimo (títulos, listas, negrito). Sem HTML cru: tudo passa pelo React. */
function inline(texto: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith('**') && parte.endsWith('**') ? <strong key={i}>{parte.slice(2, -2)}</strong> : parte,
  )
}

export default function MarkdownSimples({ texto }: { texto: string }) {
  const blocos: ReactNode[] = []
  let lista: string[] = []
  let ordenada = false
  const fechaLista = (k: number) => {
    if (!lista.length) return
    const itens = lista.map((l, i) => <li key={i}>{inline(l)}</li>)
    blocos.push(ordenada ? <ol key={`l${k}`}>{itens}</ol> : <ul key={`l${k}`}>{itens}</ul>)
    lista = []
  }
  texto.split('\n').forEach((linha, k) => {
    const t = linha.trim()
    const h = t.match(/^(#{1,4})\s+(.*)$/)
    const li = t.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/)
    if (li) {
      const ord = /^\d/.test(t)
      if (lista.length && ord !== ordenada) fechaLista(k)
      ordenada = ord
      lista.push(li[1])
      return
    }
    fechaLista(k)
    if (h) blocos.push(<h4 key={k}>{inline(h[2])}</h4>)
    else if (t) blocos.push(<p key={k}>{inline(t)}</p>)
  })
  fechaLista(texto.length)
  return <div className="md">{blocos}</div>
}
