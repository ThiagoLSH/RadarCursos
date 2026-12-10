/**
 * Curso preparatório — planejamento.
 * Esta é uma seção de PLANEJAMENTO: preço e data de lançamento ainda não foram
 * definidos. Não invente preço nem data aqui.
 */

export const metodoConteudo = {
  titulo: 'Como o conteúdo é produzido',
  descricao:
    'Todo material é escrito por nós, a partir de fontes públicas e oficiais, e organizado em linguagem de iniciante. Nada é copiado de cursos ou apostilas de terceiros.',
  passos: [
    'Pesquisar o que cai: editais, conteúdo programático e provas anteriores da banca',
    'Estudar a fonte oficial: texto da lei, Constituição, edital e site da banca',
    'Reescrever com nossas palavras, em resumo curto e direto',
    'Montar questões de fixação autorais, sem copiar questões protegidas',
    'Revisar: o que não tiver confirmação no texto oficial fica marcado como "a confirmar"',
  ],
}

export const fontesDeConteudo = [
  'Planalto (planalto.gov.br): Constituição e leis na íntegra',
  'Editais e sites das bancas (Cebraspe, IDECAN, AOCP): conteúdo programático e formato de prova',
  'Diários Oficiais: publicações e retificações de edital',
  'Provas anteriores: apenas para entender o estilo da banca, sem reproduzir o texto',
]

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
      'Foco na PM PE: banca AOCP, base comum e o estilo de prova da banca.',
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
    motivo: '1.320 vagas, mas as inscrições deste ciclo já fecharam — vale para o próximo ciclo.',
  },
  {
    concurso: 'GCM Natal',
    motivo: 'Alvo de estudo do Thiago: ~130 vagas previstas, comissão formada, sem banca/data ainda.',
  },
]

export const decisoesPendentes = [
  'Formato do curso (vídeo é o forte do Thiago — a definir)',
  'Preço (a definir)',
  'Primeiro módulo a gravar',
  'Plano de lançamento',
  'Pesquisar formato e preço da concorrência antes de definir',
]

export const avisos = [
  'Não prometer aprovação.',
  'Não copiar material de terceiros: pesquisar, reescrever com nossas palavras e citar a fonte oficial.',
  'A correção das questões é feita no chat com o Robson — sem gabarito exposto no curso.',
]
