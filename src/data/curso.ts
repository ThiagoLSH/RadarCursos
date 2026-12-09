/**
 * Curso preparatório — planejamento.
 * Esta é uma seção de PLANEJAMENTO: preço e data de lançamento ainda não foram
 * definidos. Não invente preço nem data aqui.
 */

export const modeloReferencia = {
  nome: 'Missão ELITE (@missaoeliteofc)',
  post: 'https://www.instagram.com/p/DgJf0W1Ml98/',
  descricao:
    'Exemplo indicado pelo Thiago em 09/12/2026. Focado em Soldado PMPE e Bombeiro PE (banca AOCP).',
  comoFunciona: [
    'Missão do dia pronta para o aluno executar',
    '+2.000 questões AOCP com a pegadinha explicada',
    'Simulado de 60 questões todo domingo',
    'Redação corrigida de 0 a 40',
    'Venda por "Manda PREÇO no direct" + link na bio',
  ],
  gancho:
    'Regras de eliminação como gancho: zerou um bloco, está fora; redação abaixo de 12, está fora.',
  precoReferencia:
    'O modelo vende por menos de R$ 1/dia — é o preço DELES, não o do nosso curso. Nosso preço ainda será definido.',
}

export const publicoAlvo = {
  titulo: 'Para quem está começando do zero',
  descricao:
    'O curso é para quem também está iniciando, como o Thiago. Curso "do zero", base geral, linguagem de iniciante. O diferencial: ele estuda junto com o aluno, no mesmo ritmo.',
}

export interface Trilha {
  id: string
  nome: string
  descricao: string
  vagas: string
}

export const trilhas: Trilha[] = [
  {
    id: 'base',
    nome: 'Base comum',
    descricao:
      'O que cai em todos: Português, Matemática e Raciocínio Lógico, Constitucional, Administrativo, Direitos Humanos, Lei 13.022/2014 e Informática.',
    vagas: 'Todos os concursos',
  },
  {
    id: 'gcm',
    nome: 'Trilha GCM',
    descricao:
      'Foco na GCM Natal: Lei 13.022/2014, Constituição, Conhecimentos Gerais de Natal/RN e legislação municipal.',
    vagas: 'GCM Natal: ~130 vagas previstas',
  },
  {
    id: 'pp',
    nome: 'Trilha Polícia Penal',
    descricao:
      'Foco na PP PB: Direito Penal, Direito Processual Penal, Execução Penal e Legislação Especial.',
    vagas: 'PP PB: 1.000 vagas, edital iminente',
  },
  {
    id: 'pm',
    nome: 'Trilha PM',
    descricao:
      'Foco na PM PE (modelo Missão Elite): o formato de missão diária e simulado de domingo nasceu para esse mercado.',
    vagas: 'PM PE: 1.320 vagas (inscrições encerradas — próximo ciclo)',
  },
]

export const mercados = [
  {
    concurso: 'PP PB',
    motivo: 'Principal mercado com prova pela frente: 1.000 vagas, banca IDECAN, edital iminente.',
  },
  {
    concurso: 'PM PE',
    motivo: 'Território do Missão Elite: 1.320 vagas, mas as inscrições deste ciclo já fecharam — vale para o próximo ciclo.',
  },
  {
    concurso: 'GCM Natal',
    motivo: 'Alvo de estudo do Thiago: ~130 vagas previstas, comissão formada, sem banca/data ainda.',
  },
]

export const decisoesPendentes = [
  'Formato do curso (vídeo é o forte do Thiago — a definir)',
  'Preço (a definir — não usar o preço do Missão Elite como se fosse o nosso)',
  'Primeiro módulo a gravar',
  'Plano de lançamento',
  'Observar formato e preço da concorrência no Instagram antes de definir',
]

export const avisos = [
  'Não prometer aprovação.',
  'Não usar material de terceiros sem checar direitos.',
  'A correção das questões é feita no chat com o Robson — sem gabarito exposto no curso.',
]
