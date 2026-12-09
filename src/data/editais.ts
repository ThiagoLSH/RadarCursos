/**
 * Editais do radar — verificados em 09/12/2026.
 * Para adicionar ou atualizar um edital, edite este arquivo.
 * Regra: só o que for oficial. Expectativa é expectativa — marque como tal.
 */

export type StatusEdital =
  | 'Edital publicado'
  | 'Banca definida'
  | 'Comissão formada'
  | 'Previsto'
  | 'Inscrições abertas'
  | 'Prova aplicada'
  | 'Realizado'
  | 'Desmentido'

export interface Edital {
  id: string
  concurso: string
  orgao: string
  estado: 'RN' | 'PB' | 'PE' | 'CE'
  vagas: string
  salario: string
  banca: string
  nivel: string
  inscricoes: string
  prova: string
  taxa?: string
  /** Datas oficiais em ISO (AAAA-MM-DD), usadas só para contagem regressiva. */
  provaData?: string
  inscricoesFim?: string
  status: StatusEdital
  /** Alvo principal de estudo do Thiago. */
  alvoPrincipal?: boolean
  /** Mercado em potencial para o curso. */
  mercadoCurso?: boolean
  notas: string[]
  fonte?: { rotulo: string; url: string }
}

/** Data da última verificação dos editais. */
export const atualizadoEm = '09/12/2026'

export const editais: Edital[] = [
  {
    id: 'gcm-natal',
    concurso: 'GCM Natal',
    orgao: 'Guarda Civil Municipal de Natal',
    estado: 'RN',
    vagas: '~130 previstas (120–130, podendo chegar a 200)',
    salario: 'Referência ~R$ 1.700, com progressão (a confirmar)',
    banca: 'Ainda não definida',
    nivel: 'Médio',
    inscricoes: 'Ainda não abertas',
    prova: 'Sem data oficial',
    status: 'Comissão formada',
    alvoPrincipal: true,
    mercadoCurso: true,
    notas: [
      'Comissão especial organizadora criada em dez/2025; previsto nas diretrizes orçamentárias 2027.',
      'Banca, data e quantitativo oficial ainda não divulgados.',
      'Último concurso em 2006 (Consulplan, 40 vagas, 40 questões: Português 10, Matemática 10, Específicos 10, Gerais 10, mínimo 50%).',
      'Requisitos esperados: nível médio, CNH, exames médicos, psicológica, investigação social e aptidão física.',
      'Principal alvo com prova pela frente dentro do RN.',
    ],
  },
  {
    id: 'pp-pb',
    concurso: 'Polícia Penal PB',
    orgao: 'Secretaria de Administração Penitenciária da Paraíba',
    estado: 'PB',
    vagas: '1.000 (500 + 500 cadastro de reserva)',
    salario: 'A confirmar — fontes divergem entre R$ 4.844,14 e R$ 6.308,96',
    banca: 'IDECAN',
    nivel: 'Superior',
    inscricoes: 'Edital ainda não publicado',
    prova: 'Sem data oficial',
    status: 'Banca definida',
    mercadoCurso: true,
    notas: [
      'Edital iminente, mas a previsão já foi adiada várias vezes.',
      'Depende da Lei Orgânica da carreira.',
      'Principal mercado do curso: 1.000 vagas e edital próximo.',
    ],
  },
  {
    id: 'pp-pe',
    concurso: 'Polícia Penal PE',
    orgao: 'Secretaria de Administração Penitenciária de Pernambuco',
    estado: 'PE',
    vagas: '700',
    salario: 'R$ 5.667,92',
    banca: 'Cebraspe',
    nivel: 'Superior (qualquer área) + CNH B',
    inscricoes: '12/11/2026 – 04/01/2027',
    prova: '21/03/2027 (tarde), 4h30 — 60 objetivas + discursiva (10 pts)',
    taxa: 'R$ 250',
    provaData: '2027-03-21',
    inscricoesFim: '2027-01-04',
    status: 'Edital publicado',
    notas: [
      'Edital nº 1 SAD-SEAP/PE, publicado no DOE de 04/11/2026.',
      'Cidades de prova: Arcoverde, Caruaru, Petrolina e Recife.',
      'P1 (20 gerais): Língua Portuguesa, Ética no Serviço Público, Legislação Estadual, Noções de Informática.',
      'P2 (40 específicos): Direito Administrativo, Direito Constitucional, Direito Penal, Direito Processual Penal, Legislação Especial (inclui Lei 15.358/2026), Execução Penal, Direitos Humanos e Participação Social.',
      'Mínimo de 30 pontos nas objetivas; discursiva com mínimo de 5/10. Errar não desconta pontos.',
      'Thiago descartou como alvo em 09/12/2026: pouco tempo para estudar até a prova (2h/dia). Fica só como referência.',
    ],
    fonte: {
      rotulo: 'Cebraspe — SEAP PE 2026',
      url: 'https://cebraspe.org.br/concursos/seap_pe_26',
    },
  },
  {
    id: 'pm-pe',
    concurso: 'PM PE',
    orgao: 'Polícia Militar de Pernambuco',
    estado: 'PE',
    vagas: '1.320 (1.250 Soldado + 70 Oficial)',
    salario: 'R$ 5.617,92 (soldo de Soldado)',
    banca: 'AOCP',
    nivel: 'Médio (Soldado) / Superior (Oficial)',
    inscricoes: 'Encerradas em 23/11/2026',
    prova: '21/02/2027',
    provaData: '2027-02-21',
    status: 'Edital publicado',
    mercadoCurso: true,
    notas: [
      'Inscrições já fecharam — Thiago perdeu este ciclo.',
      'Vale para o próximo ciclo e como mercado do modelo Missão Elite (o modelo é focado na PMPE).',
    ],
    fonte: {
      rotulo: 'Gran Cursos — Concurso PM PE',
      url: 'https://blog.grancursosonline.com.br/concurso-pm-pe/',
    },
  },
  {
    id: 'pm-pb-oficial',
    concurso: 'PM PB — Oficial',
    orgao: 'Polícia Militar da Paraíba',
    estado: 'PB',
    vagas: '30',
    salario: 'De R$ 3.003,48 (cadete) a R$ 8.745,75 (2º Tenente)',
    banca: 'A definir no edital',
    nivel: 'Superior',
    inscricoes: 'Abertas até 23/12/2026',
    prova: 'Seleção usa só a nota do ENEM 2026',
    taxa: 'R$ 120',
    inscricoesFim: '2026-12-23',
    status: 'Inscrições abertas',
    notas: [
      'Só vale para quem fez o ENEM 2026 — a seleção é só pela nota do ENEM.',
      'Prazo de isenção da taxa vencia em 11/12/2026.',
    ],
    fonte: {
      rotulo: 'Gran Cursos — PM PB Oficial 2026',
      url: 'https://blog.grancursosonline.com.br/concurso-pm-pb-oficial-edital-publicado-2026/',
    },
  },
  {
    id: 'gcm-recife',
    concurso: 'GCM Recife',
    orgao: 'Guarda Civil Municipal do Recife',
    estado: 'PE',
    vagas: '400',
    salario: 'R$ 3.240,00 (termo de referência)',
    banca: 'AOCP',
    nivel: 'Médio',
    inscricoes: 'Ainda não abertas',
    prova: 'Sem data oficial',
    status: 'Banca definida',
    notas: [
      'O valor de R$ 1.932,67 que circulava era do edital de 2014, desatualizado. O valor atual é o do termo de referência.',
    ],
  },
  {
    id: 'gcm-fortaleza',
    concurso: 'GCM Fortaleza',
    orgao: 'Guarda Civil Municipal de Fortaleza',
    estado: 'CE',
    vagas: 'A definir',
    salario: '~R$ 3.152,78 + benefícios (último edital)',
    banca: 'Ainda não definida',
    nivel: 'Médio',
    inscricoes: 'Ainda não abertas',
    prova: 'Sem data oficial',
    status: 'Comissão formada',
    notas: ['Comissão formada; quantitativo de vagas ainda a definir.'],
  },
  {
    id: 'gcm-campina-grande',
    concurso: 'GCM Campina Grande',
    orgao: 'Guarda Civil Municipal de Campina Grande',
    estado: 'PB',
    vagas: '30',
    salario: 'R$ 1.535,84 + gratificação de 100%',
    banca: 'IDECAN',
    nivel: 'Médio',
    inscricoes: 'Normais encerradas — Justiça mandou reabrir para isenção/cota',
    prova: '10/01/2027',
    provaData: '2027-01-10',
    status: 'Edital publicado',
    notas: [
      'Inscrições normais já fecharam; a reabertura determinada pela Justiça vale para quem tem direito a isenção ou cota. Acompanhar a reabertura.',
    ],
    fonte: {
      rotulo: 'Estratégia — GCM Campina Grande',
      url: 'https://concursos.estrategia.com/portal/concurso-guarda-de-campina-grande-pb/',
    },
  },
  {
    id: 'pp-rn',
    concurso: 'Polícia Penal RN',
    orgao: 'Secretaria de Administração Penitenciária do RN',
    estado: 'RN',
    vagas: '260 (200 policiais penais + 60 especialistas)',
    salario: 'R$ 5.681,78 (Policial Penal)',
    banca: 'Instituto Avalia',
    nivel: 'Superior',
    inscricoes: '22/06/2026 – 27/07/2026 (encerradas)',
    prova: '13/09/2026 — já aplicada',
    taxa: 'R$ 130',
    status: 'Prova aplicada',
    notas: [
      'Edital nº 002/2026, publicado em 18/06/2026.',
      'Prova objetiva com 100 questões; eliminação abaixo de 73 pontos.',
      'Fases seguintes: TAF, psicológica, toxicológico, investigação social e curso de formação (~3 meses, em Natal).',
      'Não é mais um alvo com prova pela frente — só cadastro de reserva e próximas fases.',
    ],
  },
  {
    id: 'pm-rn-2026',
    concurso: 'PM RN 2026',
    orgao: 'Polícia Militar do Rio Grande do Norte',
    estado: 'RN',
    vagas: '146',
    salario: 'A confirmar no edital',
    banca: 'IDECAN',
    nivel: 'Superior (Saúde) / Médio (Músicos)',
    inscricoes: 'Encerradas',
    prova: '20/09/2026 — já aplicada',
    status: 'Realizado',
    notas: [
      'Edital só para Praças de Saúde e Praças Músicos. Não era o quadro geral ostensivo.',
    ],
  },
  {
    id: 'pp-ce',
    concurso: 'Polícia Penal CE',
    orgao: 'Secretaria da Administração Penitenciária do Ceará',
    estado: 'CE',
    vagas: 'Sem quantitativo definido',
    salario: 'A definir',
    banca: 'Ainda não definida',
    nivel: 'Médio, até 34 anos, CNH B',
    inscricoes: 'Ainda não abertas',
    prova: 'Sem data oficial',
    status: 'Previsto',
    notas: ['Consta no PLOA/LOA 2026. Nenhuma vaga definida até aqui.'],
  },
  {
    id: 'gcm-petrolina',
    concurso: 'GCM Petrolina',
    orgao: 'Guarda Civil Municipal de Petrolina',
    estado: 'PE',
    vagas: '240 (boato — não confirmado)',
    salario: 'A definir',
    banca: 'Sem banca',
    nivel: 'Médio',
    inscricoes: 'Não há edital',
    prova: 'Sem data',
    status: 'Desmentido',
    notas: [
      'Em 23/11/2026 a prefeitura negou que exista concurso autorizado ou edital publicado.',
      'As 240 vagas que circulavam eram boato. Não contar com esse concurso por enquanto.',
    ],
    fonte: {
      rotulo: 'Prefeitura de Petrolina — esclarecimento',
      url: 'https://www.prefeituradepetrolina.org/prefeitura-de-petrolina-esclarece-sobre-concurso-da-guarda-civil/',
    },
  },
]
