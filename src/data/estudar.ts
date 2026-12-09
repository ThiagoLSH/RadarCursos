/**
 * Conteúdos de estudo — as 8 matérias da base GCM (nível médio, 2h/dia).
 * Cada matéria tem um resumo conciso, o dia dela no ciclo, o que mais cai
 * e questões de fixação. Sem gabarito: a correção é feita no chat com o Robson.
 *
 * Resumos de Direito seguem os textos oficiais (CF/88 e Lei 13.022/2014).
 * Detalhe sem confirmação no texto oficial é marcado "a confirmar no texto oficial".
 */

import type { Questao } from './types'

export interface Materia {
  id: string
  nome: string
  dia: string
  resumo: string
  fonte?: string
  oQueMaisCai: string[]
  questoes: Questao[]
}

export const materias: Materia[] = [
  {
    id: 'portugues',
    nome: 'Língua Portuguesa',
    dia: 'Segunda-feira',
    resumo:
      'A base de todas as provas de GCM: interpretação de texto e gramática. Quem domina Português pontua em qualquer banca, porque a matéria aparece em todos os concursos da área.',
    oQueMaisCai: [
      'Crase',
      'Concordância verbal e nominal',
      'Regência verbal',
      'Pontuação',
      'Interpretação de texto',
    ],
    questoes: [
      {
        numero: 1,
        enunciado: 'Assinale a alternativa em que o uso da crase está correto:',
        alternativas: [
          'Vou à pé para o trabalho.',
          'Chegaremos à uma hora.',
          'Ele foi à festa de formatura.',
          'Entreguei o documento à ela.',
          'Estou à espera de notícias.',
        ],
      },
      {
        numero: 2,
        enunciado: 'Assinale a alternativa com concordância verbal correta:',
        alternativas: [
          'Fazem três anos que ele passou no concurso.',
          'Haviam muitos candidatos na fila.',
          'Mais de um guarda chegou atrasado.',
          'Precisam-se de reforços urgentes.',
          'Os Estados Unidos são um país grande.',
        ],
      },
      {
        numero: 3,
        enunciado:
          'Em "O guarda assistiu ao acidente", a regência do verbo "assistir" está:',
        alternativas: [
          'correta, pois assistir no sentido de presenciar é transitivo indireto.',
          'incorreta, deveria ser "assistiu o acidente".',
          'correta, pois assistir é sempre transitivo direto.',
          'incorreta, o correto seria "assistiu com o acidente".',
          'correta apenas na linguagem coloquial.',
        ],
      },
      {
        numero: 4,
        enunciado: 'Assinale a alternativa em que a vírgula está empregada corretamente:',
        alternativas: [
          'Os guardas, chegaram cedo.',
          'Natal, capital do Rio Grande do Norte, é conhecida por suas dunas.',
          'O comandante, disse que a ronda, começaria às 6h.',
          'O curso, de formação terá, três meses.',
          'A prova, será aplicada, em Natal.',
        ],
      },
      {
        numero: 5,
        enunciado:
          'Leia o trecho: "A Guarda Municipal atua de forma preventiva, protegendo os bens, serviços e instalações do município." A ideia central do trecho é:',
        alternativas: [
          'a Guarda investiga crimes.',
          'a Guarda tem função preventiva de proteção.',
          'a Guarda substitui a Polícia Militar.',
          'a Guarda só atua à noite.',
          'a Guarda fiscaliza rodovias.',
        ],
      },
    ],
  },
  {
    id: 'matematica',
    nome: 'Matemática e Raciocínio Lógico',
    dia: 'Terça-feira',
    resumo:
      'Contas diretas e lógica. A maioria das questões é de porcentagem, proporção e sequências — é matéria de treino: quem pratica, acerta.',
    oQueMaisCai: [
      'Porcentagem',
      'Razão e proporção',
      'Regra de três',
      'Sequências numéricas',
      'Problemas com frações',
    ],
    questoes: [
      {
        numero: 1,
        enunciado:
          'De 130 vagas previstas, 30% são para cadastro de reserva. Quantas vagas são de cadastro de reserva?',
        alternativas: ['26', '39', '42', '45', '52'],
      },
      {
        numero: 2,
        enunciado: 'Na sequência 3, 7, 11, 15, ... o próximo termo é:',
        alternativas: ['18', '19', '20', '21', '22'],
      },
      {
        numero: 3,
        enunciado:
          'Um guarda percorre 12 km em 1h30. Mantendo o mesmo ritmo, em 2h30 ele percorre:',
        alternativas: ['18 km', '20 km', '22 km', '24 km', '25 km'],
      },
      {
        numero: 4,
        enunciado:
          'Em um grupo de 60 candidatos, 2/3 já fizeram o TAF. Quantos ainda não fizeram?',
        alternativas: ['15', '20', '25', '30', '40'],
      },
      {
        numero: 5,
        enunciado:
          'Se todos os guardas são servidores municipais e alguns servidores municipais são concursados, é correto concluir que:',
        alternativas: [
          'todos os guardas são concursados.',
          'alguns guardas podem ser concursados.',
          'nenhum guarda é concursado.',
          'todos os concursados são guardas.',
          'nenhum servidor municipal é guarda.',
        ],
      },
    ],
  },
  {
    id: 'lei-13022',
    nome: 'Lei 13.022/2014',
    dia: 'Quarta-feira',
    resumo:
      'O Estatuto Geral das Guardas Municipais. Art. 2º: as Guardas Municipais são instituições de caráter civil, uniformizadas e armadas conforme previsto em lei, com função de proteção municipal preventiva. Art. 3º: os princípios da atuação — proteção dos direitos humanos fundamentais, preservação da vida, redução do sofrimento e diminuição das perdas, patrulhamento preventivo, compromisso com a evolução social da comunidade e uso progressivo da força. Art. 5º: as competências gerais, entre elas zelar pelos bens, equipamentos e prédios públicos do Município.',
    fonte: 'Texto oficial da Lei nº 13.022/2014 (Planalto).',
    oQueMaisCai: [
      'Caráter civil da Guarda (art. 2º)',
      'Princípios da atuação (art. 3º)',
      'Competências gerais (art. 5º)',
      'O que a Guarda pode e não pode fazer',
    ],
    questoes: [
      {
        numero: 1,
        enunciado:
          'Segundo o art. 2º da Lei 13.022/2014, as Guardas Municipais são instituições de caráter:',
        alternativas: ['militar', 'civil', 'federal', 'estadual', 'misto'],
      },
      {
        numero: 2,
        enunciado:
          'É um princípio da atuação das Guardas Municipais, conforme o art. 3º da Lei 13.022/2014:',
        alternativas: [
          'uso imediato da força máxima.',
          'proteção dos direitos humanos fundamentais.',
          'policiamento ostensivo em rodovias federais.',
          'investigação de crimes federais.',
          'arrecadação de multas.',
        ],
      },
      {
        numero: 3,
        enunciado:
          'Compete às Guardas Municipais, segundo o art. 5º da Lei 13.022/2014:',
        alternativas: [
          'zelar pelos bens, equipamentos e prédios públicos do Município.',
          'investigar crimes de competência federal.',
          'executar mandados de prisão da Justiça Federal.',
          'policiar rodovias estaduais.',
          'fiscalizar o trânsito em rodovias federais.',
        ],
      },
      {
        numero: 4,
        enunciado:
          'O uso progressivo da força, previsto entre os princípios da Lei 13.022/2014, significa:',
        alternativas: [
          'usar sempre a força máxima.',
          'usar a força de forma gradual, conforme a necessidade.',
          'nunca usar a força.',
          'usar a força apenas à noite.',
          'usar a força somente contra bens públicos.',
        ],
      },
      {
        numero: 5,
        enunciado:
          'A função das Guardas Municipais é, conforme a Lei 13.022/2014, de proteção municipal:',
        alternativas: ['repressiva', 'investigativa', 'preventiva', 'judiciária', 'legislativa'],
      },
    ],
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    dia: 'Quinta-feira',
    resumo:
      'Constituição Federal de 1988. Art. 5º: direitos e garantias fundamentais — ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei (inciso II); a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial (inciso XI). Art. 144, § 8º: os Municípios poderão constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei. Art. 37: princípios da administração pública — legalidade, impessoalidade, moralidade, publicidade e eficiência.',
    fonte: 'Texto oficial da Constituição Federal de 1988 (Planalto).',
    oQueMaisCai: [
      'Art. 5º — legalidade e inviolabilidade do domicílio',
      'Art. 144, § 8º — base constitucional da Guarda Municipal',
      'Princípios do art. 37',
      'Liberdade de expressão e vedação ao anonimato',
    ],
    questoes: [
      {
        numero: 1,
        enunciado:
          'O art. 144, § 8º, da Constituição dispõe que os Municípios poderão constituir guardas municipais destinadas à:',
        alternativas: [
          'investigação de crimes.',
          'proteção de seus bens, serviços e instalações.',
          'policiamento de rodovias.',
          'execução de mandados judiciais.',
          'arrecadação de tributos.',
        ],
      },
      {
        numero: 2,
        enunciado: 'Conforme o art. 5º, II, da Constituição:',
        alternativas: [
          'todos podem fazer o que quiserem.',
          'ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei.',
          'a lei pode retroagir sempre.',
          'o anonimato é permitido.',
          'a prisão independe de lei.',
        ],
      },
      {
        numero: 3,
        enunciado:
          'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo:',
        alternativas: [
          'a qualquer hora, por determinação judicial.',
          'em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
          'somente durante a noite.',
          'para fiscalizar impostos.',
          'por ordem de qualquer autoridade.',
        ],
      },
      {
        numero: 4,
        enunciado:
          'São princípios da administração pública, conforme o art. 37 da Constituição:',
        alternativas: [
          'legalidade, impessoalidade, moralidade, publicidade e eficiência.',
          'legalidade, hierarquia, disciplina, ordem e progresso.',
          'moralidade, celeridade, economia, lucro e eficiência.',
          'publicidade, sigilo, hierarquia, disciplina e ordem.',
          'impessoalidade, sigilo, lucro, celeridade e hierarquia.',
        ],
      },
      {
        numero: 5,
        enunciado: 'É livre a manifestação do pensamento, sendo:',
        alternativas: [
          'permitido o anonimato.',
          'vedado o anonimato.',
          'permitida apenas para servidores.',
          'vedada em repartições públicas.',
          'permitida somente com autorização judicial.',
        ],
      },
    ],
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    dia: 'Quinta-feira',
    resumo:
      'Princípios da administração pública (art. 37 da Constituição): legalidade, impessoalidade, moralidade, publicidade e eficiência. Atos administrativos: conceito e atributos — presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade. Poderes administrativos: vinculado, discricionário, hierárquico, disciplinar, regulamentar e de polícia. Licitações e contratos: noções gerais. A lista exata de atributos cobrada por cada banca varia — a confirmar no texto oficial e no edital.',
    fonte: 'Constituição Federal de 1988, art. 37 (Planalto).',
    oQueMaisCai: [
      'Princípios do art. 37',
      'Atributos do ato administrativo',
      'Poderes da administração',
      'Poder de polícia',
    ],
    questoes: [
      {
        numero: 1,
        enunciado:
          'O princípio da legalidade, no Direito Administrativo, significa que a administração pública só pode fazer:',
        alternativas: [
          'o que a lei permite.',
          'o que o administrador entender melhor.',
          'o que for mais rápido.',
          'o que a maioria decidir.',
          'o que for mais barato.',
        ],
      },
      {
        numero: 2,
        enunciado: 'São atributos do ato administrativo:',
        alternativas: [
          'presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade.',
          'legalidade, moralidade, eficiência e sigilo.',
          'hierarquia, disciplina, ordem e progresso.',
          'publicidade, sigilo, celeridade e economia.',
          'vinculação, discricionariedade, hierarquia e disciplina.',
        ],
      },
      {
        numero: 3,
        enunciado: 'O poder de polícia da administração pública consiste em:',
        alternativas: [
          'investigar crimes.',
          'limitar direitos individuais em benefício do interesse público.',
          'prender suspeitos.',
          'julgar processos criminais.',
          'arrecadar impostos federais.',
        ],
      },
      {
        numero: 4,
        enunciado: 'O poder discricionário difere do poder vinculado porque:',
        alternativas: [
          'não precisa seguir a lei.',
          'permite ao administrador certa margem de escolha quanto à conveniência e oportunidade, dentro da lei.',
          'só existe no Poder Judiciário.',
          'dispensa motivação.',
          'é ilimitado.',
        ],
      },
      {
        numero: 5,
        enunciado:
          'A publicidade, como princípio da administração pública, exige:',
        alternativas: [
          'sigilo de todos os atos.',
          'divulgação dos atos administrativos, salvo as exceções legais.',
          'publicação apenas em jornal impresso.',
          'divulgação somente quando houver pedido.',
          'sigilo dos atos de pessoal.',
        ],
      },
    ],
  },
  {
    id: 'direitos-humanos',
    nome: 'Direitos Humanos',
    dia: 'Quinta-feira',
    resumo:
      'Direitos humanos são os direitos básicos de todas as pessoas — vida, liberdade, igualdade, dignidade. Na Constituição, aparecem sobretudo no art. 5º. A atuação da Guarda Municipal deve seguir os princípios da Lei 13.022/2014 (art. 3º): proteção dos direitos humanos fundamentais, preservação da vida e uso progressivo da força. A Declaração Universal dos Direitos Humanos (1948) é o documento de referência internacional sobre o tema.',
    fonte: 'Constituição Federal de 1988, art. 5º; Lei 13.022/2014, art. 3º.',
    oQueMaisCai: [
      'Dignidade da pessoa humana',
      'Direitos do art. 5º',
      'Uso progressivo da força',
      'Relação entre segurança pública e direitos humanos',
    ],
    questoes: [
      {
        numero: 1,
        enunciado: 'A dignidade da pessoa humana é:',
        alternativas: [
          'um princípio sem força normativa.',
          'um dos fundamentos da República Federativa do Brasil (art. 1º, III, da Constituição).',
          'um direito apenas dos servidores públicos.',
          'um conceito sem previsão constitucional.',
          'válida somente em tempos de paz.',
        ],
      },
      {
        numero: 2,
        enunciado:
          'O uso progressivo da força pela Guarda Municipal significa que a força deve ser usada:',
        alternativas: [
          'sempre no nível máximo.',
          'de forma gradual e proporcional à necessidade.',
          'apenas contra bens públicos.',
          'somente à noite.',
          'sem qualquer limite.',
        ],
      },
      {
        numero: 3,
        enunciado: 'A Declaração Universal dos Direitos Humanos foi proclamada em:',
        alternativas: ['1945', '1948', '1969', '1988', '2000'],
      },
      {
        numero: 4,
        enunciado: 'São características dos direitos humanos, em regra:',
        alternativas: [
          'universais, indivisíveis e indisponíveis.',
          'restritos a cidadãos brasileiros.',
          'disponíveis e renunciáveis livremente.',
          'válidos apenas para servidores públicos.',
          'criados por lei municipal.',
        ],
      },
      {
        numero: 5,
        enunciado:
          'A atuação da Guarda Municipal, segundo a Lei 13.022/2014, deve ter como princípio:',
        alternativas: [
          'a repressão imediata.',
          'a proteção dos direitos humanos fundamentais.',
          'a investigação criminal.',
          'o policiamento de rodovias.',
          'a execução de penas.',
        ],
      },
    ],
  },
  {
    id: 'conhecimentos-gerais',
    nome: 'Conhecimentos Gerais de Natal/RN e legislação municipal',
    dia: 'Sexta-feira',
    resumo:
      'História e geografia de Natal e do Rio Grande do Norte, atualidades, e noções da legislação municipal — em especial a Lei Orgânica do Município, que organiza a estrutura e o funcionamento do município. Natal, capital do Rio Grande do Norte, foi fundada em 1599. Os artigos específicos da Lei Orgânica mais cobrados variam por banca — a confirmar no texto oficial.',
    oQueMaisCai: [
      'História de Natal',
      'Geografia do Rio Grande do Norte',
      'Atualidades',
      'Lei Orgânica do Município',
    ],
    questoes: [
      {
        numero: 1,
        enunciado: 'Natal é a capital de qual estado?',
        alternativas: ['Paraíba', 'Ceará', 'Rio Grande do Norte', 'Pernambuco', 'Alagoas'],
      },
      {
        numero: 2,
        enunciado: 'A cidade de Natal foi fundada em:',
        alternativas: ['1500', '1532', '1599', '1654', '1822'],
      },
      {
        numero: 3,
        enunciado: 'A Lei Orgânica do Município de Natal é:',
        alternativas: [
          'uma lei federal.',
          'a lei maior do município, que organiza sua estrutura e funcionamento.',
          'um decreto do prefeito.',
          'uma resolução da Câmara apenas sobre trânsito.',
          'a Constituição do Estado.',
        ],
      },
      {
        numero: 4,
        enunciado: 'São poderes do Município:',
        alternativas: [
          'Executivo e Legislativo.',
          'Executivo, Legislativo e Judiciário.',
          'apenas o Executivo.',
          'apenas o Legislativo.',
          'Executivo e Judiciário.',
        ],
      },
      {
        numero: 5,
        enunciado: 'O Rio Grande do Norte faz divisa com:',
        alternativas: [
          'Paraíba e Ceará.',
          'Paraíba e Pernambuco.',
          'Ceará e Piauí.',
          'Ceará e Paraíba.',
          'Pernambuco e Alagoas.',
        ],
      },
    ],
  },
  {
    id: 'informatica',
    nome: 'Noções de Informática',
    dia: 'Revisão de sábado e simulado de domingo',
    resumo:
      'Sistemas operacionais (Windows), pacote Office (Word, Excel, PowerPoint), internet, e-mail e segurança da informação. Conceitos básicos e atalhos caem sempre — é matéria de pontos fáceis para quem treina.',
    oQueMaisCai: [
      'Atalhos de teclado',
      'Funções básicas do Windows e do Office',
      'Internet e e-mail',
      'Segurança (senhas, phishing, vírus)',
    ],
    questoes: [
      {
        numero: 1,
        enunciado: 'No Windows, o atalho para copiar um item selecionado é:',
        alternativas: ['Ctrl + X', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + A'],
      },
      {
        numero: 2,
        enunciado:
          'O atalho Ctrl + Z, no Windows e na maioria dos programas, serve para:',
        alternativas: [
          'copiar.',
          'colar.',
          'desfazer a última ação.',
          'salvar.',
          'fechar o programa.',
        ],
      },
      {
        numero: 3,
        enunciado: 'No Excel, uma fórmula sempre começa com:',
        alternativas: ['ponto e vírgula', 'sinal de igual (=)', 'aspas', 'dois-pontos', 'sinal de mais'],
      },
      {
        numero: 4,
        enunciado:
          'Um e-mail que tenta enganar o usuário para roubar senhas é chamado de:',
        alternativas: ['spam', 'phishing', 'firewall', 'backup', 'antivírus'],
      },
      {
        numero: 5,
        enunciado: 'A extensão .docx está associada a:',
        alternativas: ['planilhas', 'apresentações', 'documentos de texto', 'imagens', 'vídeos'],
      },
    ],
  },
]
