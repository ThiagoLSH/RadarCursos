/**
 * Plano de estudos — trilha GCM, foco GCM Natal.
 * Fonte: plano fixo entregue no chat em 09/12/2026 (2h/dia, do zero).
 * A correção das questões é feita no chat com o Robson — não há gabarito aqui.
 */

import type { Questao } from './types'

export const alvo = {
  concurso: 'GCM Natal (RN)',
  descricao:
    'Prevista, comissão organizadora criada em dez/2025, prevista nas diretrizes orçamentárias 2027. Banca, data e quantitativo oficial ainda não divulgados.',
  expectativa: '~130 vagas (120–130, podendo chegar a 200)',
  nivel: 'Nível médio',
  ultimoConcurso:
    'Último concurso em 2006: 40 vagas, 40 questões (Português 10, Matemática 10, Específicos 10, Gerais 10).',
  descartados: [
    'PP RN: prova já aplicada em 13/09/2026 — só cadastro de reserva / próximas fases.',
    'PM RN 2026: só Saúde e Músicos.',
    'PP PE: descartada em 09/12/2026 — pouco tempo (2h/dia) até a prova de 21/03/2027.',
  ],
}

export interface DiaCiclo {
  dia: string
  materia: string
  detalhe?: string
}

/** Ciclo semanal — 2h por dia. */
export const cicloSemanal: DiaCiclo[] = [
  { dia: 'Segunda', materia: 'Língua Portuguesa' },
  { dia: 'Terça', materia: 'Matemática e Raciocínio Lógico' },
  { dia: 'Quarta', materia: 'Lei 13.022/2014 + Constituição' },
  { dia: 'Quinta', materia: 'Constitucional, Administrativo e Direitos Humanos' },
  { dia: 'Sexta', materia: 'Conhecimentos Gerais de Natal/RN e legislação municipal' },
  { dia: 'Sábado', materia: 'Revisão com questões' },
  { dia: 'Domingo', materia: 'Simulado de 40 questões no modelo de 2006 + TAF leve' },
]

export const taf = {
  frequencia: '3x por semana',
  descricao: 'Corrida de 12 min e abdominal — treino leve, junto com o ciclo.',
}

export interface Marco {
  dias: number
  meta: string
}

export const marcos: Marco[] = [
  { dias: 30, meta: 'Fechar a base' },
  { dias: 60, meta: 'Questões por banca' },
  { dias: 90, meta: 'Simulado completo' },
]

export interface BlocoMissao {
  titulo: string
  duracao: string
  descricao: string
}

export const missao1 = {
  titulo: 'Missão 1 — Base GCM (2h)',
  subtitulo: 'Dia de quarta-feira: Lei 13.022/2014 + Constituição',
  blocos: [
    {
      titulo: 'Bloco 1 — Leitura',
      duracao: '~40 min',
      descricao:
        'Ler a Lei 13.022/2014, arts. 2º, 3º e 5º (o que é a Guarda, princípios e competências) + Constituição, art. 5º, incisos II e XI.',
    },
    {
      titulo: 'Bloco 2 — Questões',
      duracao: '~50 min',
      descricao: 'Responder as 10 questões abaixo.',
    },
    {
      titulo: 'Bloco 3 — Correção',
      duracao: '~30 min',
      descricao:
        'Mandar as respostas no chat no formato "1-A, 2-C..." — o Robson corrige e explica cada uma. Não há gabarito fixo; a correção é feita no chat.',
    },
  ] as BlocoMissao[],
  questoes: [
    {
      numero: 1,
      enunciado: 'Os guardas chegaram ___ delegacia ___ tempo de registrar a ocorrência.',
      alternativas: ['à – a', 'a – à', 'à – à', 'a – a', 'à – há'],
    },
    {
      numero: 2,
      enunciado: 'Assinale a única frase correta quanto à concordância:',
      alternativas: [
        'Fazem dois anos que o último concurso foi realizado.',
        'Haviam muitos candidatos na fila.',
        'Mais de um guarda se feriu na ocorrência.',
        'Precisam-se de guardas municipais.',
        'Os Estados Unidos é um país grande.',
      ],
    },
    {
      numero: 3,
      enunciado: 'Assinale a alternativa em que o verbo está correto quanto à regência:',
      alternativas: [
        'O guarda assistiu o acidente.',
        'Ele aspirava o cargo de comandante.',
        'O comandante visava a meta de reduzir ocorrências.',
        'O guarda procedeu a revista.',
        'Ele chegou em Natal ontem.',
      ],
    },
    {
      numero: 4,
      enunciado:
        'Segundo a Constituição, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo:',
      alternativas: [
        'em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
        'a qualquer hora, por determinação judicial.',
        'durante a noite, por determinação judicial.',
        'em caso de flagrante delito, somente durante o dia.',
        'para prestar socorro, somente com mandado judicial.',
      ],
    },
    {
      numero: 5,
      enunciado: 'Sobre direitos e garantias fundamentais, é correto afirmar que:',
      alternativas: [
        'Ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei.',
        'A lei penal não retroagirá, salvo para prejudicar o réu.',
        'É livre a manifestação do pensamento, sendo permitido o anonimato.',
        'A prisão só pode ocorrer em flagrante delito.',
        'O direito de reunião depende de autorização prévia da autoridade competente.',
      ],
    },
    {
      numero: 6,
      enunciado: 'Conforme a Lei nº 13.022/2014, a Guarda Municipal é instituição de caráter:',
      alternativas: [
        'militar, uniformizada e armada.',
        'civil, uniformizada e armada conforme previsto em lei.',
        'militar, fardada e desarmada.',
        'civil, sem uniforme e armada.',
        'federal, uniformizada e armada.',
      ],
    },
    {
      numero: 7,
      enunciado: 'É competência geral das Guardas Municipais, segundo a Lei nº 13.022/2014:',
      alternativas: [
        'zelar pelos bens, equipamentos e prédios públicos do Município.',
        'investigar crimes de competência da Polícia Federal.',
        'realizar policiamento ostensivo nas rodovias federais.',
        'executar mandados de prisão da Justiça Federal.',
        'fiscalizar o trânsito em rodovias estaduais.',
      ],
    },
    {
      numero: 8,
      enunciado: 'Na sequência 2, 6, 12, 20, 30, ... o próximo número é:',
      alternativas: ['36', '40', '42', '44', '48'],
    },
    {
      numero: 9,
      enunciado: 'Em um pelotão de 40 guardas, 3/5 são homens. Quantas mulheres há no pelotão?',
      alternativas: ['14', '16', '18', '20', '24'],
    },
    {
      numero: 10,
      enunciado: 'No Windows, o atalho para copiar um item selecionado é:',
      alternativas: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + A'],
    },
  ] as Questao[],
}
