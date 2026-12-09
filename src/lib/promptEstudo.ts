import type { Materia } from '../data/estudar'

export type Formato = 'aula' | 'reels' | 'carrossel'

export const FORMATOS: Array<{ id: Formato; rotulo: string }> = [
  { id: 'aula', rotulo: 'Aula (resumo + regras + questões)' },
  { id: 'reels', rotulo: 'Roteiro de Reels (45s)' },
  { id: 'carrossel', rotulo: 'Carrossel (8 slides)' },
]

const SAIDA: Record<Formato, string> = {
  aula: `Entregue, nesta ordem:
1. Explicação curta em linguagem de iniciante (máx. 120 palavras)
2. Regras principais em lista (5 a 8 itens)
3. 3 exemplos curtos, marcando ✔ correto e ✘ errado
4. A pegadinha mais comum de banca neste tema
5. 5 questões de múltipla escolha (A a E) AUTORAIS, sem gabarito`,
  reels: `Entregue um roteiro de Reels de 45 segundos:
- Gancho (0-3s): uma frase que prende
- Desenvolvimento (3-35s): 3 blocos curtos, cada um com texto de fala + sugestão visual na tela
- Fechamento (35-45s): resumo em 1 frase + chamada para seguir/salvar
- Legenda pronta (até 300 caracteres) e 5 hashtags
Fale em tom informal e direto, sem prometer aprovação.`,
  carrossel: `Entregue um carrossel de 8 slides:
- Slide 1: título que gera curiosidade
- Slides 2 a 7: uma ideia por slide (título curto + até 25 palavras)
- Slide 8: resumo + chamada para salvar/compartilhar
- Legenda pronta (até 300 caracteres) e 5 hashtags
Sugira o visual de cada slide em uma linha.`,
}

export function montarPrompt(m: Materia, tema: string, formato: Formato): string {
  const foco = tema === '__livre__' ? `a matéria inteira (visão geral dos pontos que mais caem: ${m.oQueMaisCai.join(', ')})` : `o tema "${tema}"`
  return `Você é um professor de concursos para Guarda Civil Municipal e Polícia Penal, explicando para quem está começando do zero.

MATÉRIA: ${m.nome}
FOCO: ${foco}
PÚBLICO: iniciante, nível médio, estudando 2h por dia

REGRAS (obrigatórias):
- Use apenas fontes públicas e oficiais (Planalto, editais, sites das bancas). Escreva com suas próprias palavras: não copie trechos de apostilas, cursos ou questões de terceiros.
- Em Direito, cite só o que consta no texto oficial da lei/Constituição. O que não puder confirmar, marque como "a confirmar no texto oficial". Nunca invente artigo, número ou prazo.
- Não coloque gabarito nas questões.
- Não prometa aprovação nem cite preço ou data de lançamento.
- No final, liste as fontes oficiais que o aluno deve conferir.

${SAIDA[formato]}`
}
