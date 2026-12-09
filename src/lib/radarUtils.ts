import type { Edital } from '../data/editais'

export function diasAte(iso?: string): number | null {
  if (!iso) return null
  const alvo = new Date(iso + 'T23:59:59')
  return Math.ceil((alvo.getTime() - Date.now()) / 86_400_000)
}

export function resumoEdital(e: Edital): string {
  const d = diasAte(e.provaData)
  return [
    `📡 ${e.concurso} (${e.estado})`,
    `Status: ${e.status}`,
    `Vagas: ${e.vagas} · Salário: ${e.salario}`,
    `Banca: ${e.banca}`,
    `Inscrições: ${e.inscricoes}`,
    `Prova: ${e.prova}${d !== null && d >= 0 ? ` (faltam ${d} dias)` : ''}`,
    e.fonte ? `Fonte: ${e.fonte.url}` : '',
  ].filter(Boolean).join('\n')
}

/** Gera um PNG 1080x1350 (formato feed/Reels cover) do card. */
export function cardPNG(e: Edital): Promise<Blob> {
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 1350
  const x = c.getContext('2d')!
  const g = x.createLinearGradient(0, 0, 1080, 1350)
  g.addColorStop(0, '#0a0e1a')
  g.addColorStop(1, '#1b2340')
  x.fillStyle = g
  x.fillRect(0, 0, 1080, 1350)
  x.fillStyle = '#e8b64c'
  x.font = 'bold 40px system-ui, sans-serif'
  x.fillText('📡 RADAR DE CONCURSOS', 80, 130)
  x.fillStyle = '#eef1f8'
  x.font = 'bold 84px system-ui, sans-serif'
  const titulo = e.concurso.length > 18 ? e.concurso.slice(0, 18) + '…' : e.concurso
  x.fillText(titulo, 80, 290)
  x.fillStyle = '#5ea8ff'
  x.font = 'bold 44px system-ui, sans-serif'
  x.fillText(`${e.status.toUpperCase()} · ${e.estado}`, 80, 370)
  const linhas: Array<[string, string]> = [
    ['VAGAS', e.vagas],
    ['SALÁRIO', e.salario],
    ['BANCA', e.banca],
    ['INSCRIÇÕES', e.inscricoes],
  ]
  let y = 500
  for (const [k, v] of linhas) {
    x.fillStyle = '#9aa4bd'
    x.font = '32px system-ui, sans-serif'
    x.fillText(k, 80, y)
    x.fillStyle = '#eef1f8'
    x.font = 'bold 46px system-ui, sans-serif'
    x.fillText(v.length > 34 ? v.slice(0, 33) + '…' : v, 80, y + 56)
    y += 170
  }
  x.fillStyle = '#9aa4bd'
  x.font = '28px system-ui, sans-serif'
  x.fillText('Confira sempre o edital oficial.', 80, 1270)
  return new Promise((res) => c.toBlob((b) => res(b!), 'image/png'))
}
