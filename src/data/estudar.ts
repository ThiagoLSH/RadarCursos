/**
 * Conteúdos de estudo — as 8 matérias da base GCM (nível médio, 2h/dia).
 * Cada matéria tem um resumo conciso, o dia dela no ciclo, o que mais cai
 * e questões de fixação. Sem gabarito: a correção é feita no chat com o Robson.
 *
 * Resumos de Direito seguem os textos oficiais (CF/88 e Lei 13.022/2014).
 * Detalhe sem confirmação no texto oficial é marcado "a confirmar no texto oficial".
 */

import type { Questao } from './types'

export interface Licao {
  titulo: string
  /** Explicação curta, em linguagem de iniciante. */
  explicacao: string
  regras: string[]
  /** Exemplos curtos; prefixo "✔" = correto, "✘" = errado. */
  exemplos?: string[]
  /** Pegadinha típica de banca. */
  pegadinha?: string
}

export interface Materia {
  id: string
  nome: string
  dia: string
  resumo: string
  fonte?: string
  licoes?: Licao[]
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
    fonte:
      'Conteúdo original, escrito a partir de gramática normativa e dos temas que se repetem em editais de GCM e Polícia Penal. O recorte exato varia por banca: confirmar no anexo de conteúdo programático do edital quando sair.',
    licoes: [
      {
        titulo: '1. Interpretação de texto',
        explicacao:
          'Interpretar é entender o que o texto diz (explícito) e o que ele permite concluir (implícito), sem inventar nada. A resposta certa sempre tem apoio no texto.',
        regras: [
          'Tema é o assunto geral; ideia central é o que o autor defende sobre o tema.',
          'Comandos como "infere-se" e "depreende-se" pedem conclusão apoiada no texto, não opinião sua.',
          'Leia o comando antes do texto: ele diz o que procurar (ideia central, finalidade, sentido de palavra, relação entre trechos).',
          'Sentido de palavra: sempre pelo contexto da frase, não pelo dicionário.',
        ],
        pegadinha:
          'Alternativas com "sempre", "nunca", "apenas", "todos" costumam exagerar o texto. Também erram as que trocam causa por consequência ou trazem algo verdadeiro que o texto não disse (extrapolação).',
      },
      {
        titulo: '2. Tipos e gêneros textuais',
        explicacao:
          'Tipo é a estrutura do texto; gênero é a forma social em que ele aparece. Um mesmo gênero pode misturar tipos.',
        regras: [
          'Narração: conta fatos no tempo, com personagens e ações.',
          'Descrição: retrata características de pessoa, lugar ou objeto.',
          'Dissertação: expõe ou defende ideias (expositiva ou argumentativa).',
          'Injunção (instrucional): orienta ou manda fazer, com verbos no imperativo ou infinitivo.',
          'Gêneros do serviço: boletim de ocorrência, relatório, ofício, comunicado, notícia.',
        ],
        pegadinha:
          'Confundir tipo com gênero: "boletim de ocorrência" é gênero; "narração" é o tipo predominante nele.',
      },
      {
        titulo: '3. Coesão e coerência',
        explicacao:
          'Coesão é a ligação entre as partes (conectivos, pronomes, repetições). Coerência é o sentido lógico do conjunto.',
        regras: [
          'Adição: e, além disso, também.',
          'Oposição: mas, porém, contudo, todavia, entretanto, no entanto.',
          'Conclusão: logo, portanto, por isso, assim.',
          'Explicação: pois (depois do verbo), porque, já que, visto que.',
          'Concessão: embora, ainda que, apesar de (reconhece um fato, mas ele não impede o outro).',
          'Condição: se, caso, desde que, a menos que.',
        ],
        exemplos: [
          '✔ Embora estivesse cansado, o guarda concluiu a ronda. (concessão)',
          '✘ Trocar "embora" por "porque" muda o sentido: passa a ser causa.',
        ],
        pegadinha:
          'Questões de reescrita: trocar o conectivo por outro da mesma ideia mantém o sentido; de ideia diferente, muda.',
      },
      {
        titulo: '4. Ortografia e palavras que confundem',
        explicacao: 'Pares que parecem iguais e a banca usa para derrubar.',
        regras: [
          'mal (oposto de bem) x mau (oposto de bom).',
          'há (verbo haver, tempo passado: "há dois anos") x a (tempo futuro ou distância: "daqui a dois anos").',
          'a fim de (finalidade) x afim (semelhante).',
          'porque (conjunção, explica) | por que (pergunta ou "pelo qual") | porquê (substantivo, vem com artigo) | por quê (fim de frase).',
          'onde (lugar onde se está) x aonde (movimento: "aonde vamos?").',
          'mas (oposição) x mais (quantidade).',
        ],
        exemplos: [
          '✔ Ele chegou há duas horas.',
          '✔ Não sei por que ele saiu.',
          '✔ Você saiu por quê?',
        ],
        pegadinha:
          'Regras de acentuação e hífen mudaram com o Acordo Ortográfico: em caso de dúvida em questão específica, conferir no VOLP (vocabulário oficial) ou no texto do edital.',
      },
      {
        titulo: '5. Pontuação (vírgula)',
        explicacao: 'A vírgula separa partes de uma frase. O erro mais cobrado é separar o que não pode ser separado.',
        regras: [
          'NÃO separar sujeito de verbo, nem verbo de complemento.',
          'Usar para separar itens de uma enumeração.',
          'Usar para isolar aposto, vocativo e expressões explicativas ("ou seja", "isto é").',
          'Usar para isolar adjunto adverbial deslocado ou longo no início da frase.',
          'Usar antes de "mas", "porém", "contudo" e conjunções de oposição.',
          'Ponto e vírgula: separa itens longos de uma lista ou orações já com vírgulas.',
        ],
        exemplos: [
          '✘ Os guardas, chegaram cedo. (vírgula entre sujeito e verbo)',
          '✔ Natal, capital do Rio Grande do Norte, tem muitas dunas. (aposto isolado)',
        ],
      },
      {
        titulo: '6. Concordância verbal e nominal',
        explicacao: 'O verbo concorda com o sujeito; o adjetivo concorda com o substantivo.',
        regras: [
          'Verbo haver no sentido de existir é impessoal: fica no singular ("Havia muitos candidatos").',
          'Verbo fazer indicando tempo decorrido também fica no singular ("Faz três anos").',
          '"Mais de um" pede verbo no singular ("Mais de um guarda chegou").',
          'Com "se": se o verbo é transitivo direto, concorda com o que vem depois ("Vendem-se casas"); se pede preposição, fica no singular ("Precisa-se de guardas").',
          'Sujeito composto antes do verbo: verbo no plural.',
          '"Meio" (advérbio) e "menos" não variam; "anexo" e "obrigado" concordam com o substantivo ou com quem fala.',
        ],
        exemplos: [
          '✔ Havia muitos candidatos na fila.',
          '✘ Haviam muitos candidatos na fila.',
          '✔ Precisa-se de reforços urgentes.',
        ],
        pegadinha:
          'O sujeito costuma vir longe do verbo ou depois dele. Ache o sujeito antes de decidir.',
      },
      {
        titulo: '7. Regência verbal',
        explicacao: 'Regência é a relação entre o verbo e o complemento, com ou sem preposição. O mesmo verbo muda de regência conforme o sentido.',
        regras: [
          'Assistir (presenciar, ver) pede "a": assistiu ao acidente. Assistir (ajudar) pede objeto direto.',
          'Obedecer e desobedecer pedem "a": obedecer à lei.',
          'Preferir uma coisa a outra (sem "do que").',
          'Visar (almejar) e aspirar (desejar) pedem "a". Aspirar (respirar) é direto.',
          'Implicar (acarretar) é direto: isso implica custos.',
          'Ir e chegar pedem "a" (não "em"): chegou ao quartel.',
          'Esquecer e lembrar: sem pronome são diretos; com pronome pedem "de" ("esqueci-me do prazo").',
        ],
        exemplos: ['✔ O guarda assistiu ao acidente.', '✔ Prefiro estudar a perder tempo.'],
      },
      {
        titulo: '8. Crase',
        explicacao: 'Crase é a fusão da preposição "a" com o artigo "a(s)" (ou com o início de "aquele", "aquela", "aquilo").',
        regras: [
          'Teste prático: troque a palavra feminina por uma masculina. Se aparecer "ao", há crase ("vou à escola" → "vou ao colégio").',
          'Há crase em locuções femininas: à noite, às vezes, à procura de, à espera de, à medida que.',
          'Há crase na indicação de horas exatas: às 8h, à uma hora.',
          'NÃO há crase antes de palavra masculina, verbo, pronome pessoal (ela, você), artigo indefinido ou expressões com palavra repetida (frente a frente).',
          'Antes de "casa" e "terra" (firme), sem determinante, não há crase.',
          'Facultativa: antes de pronome possessivo feminino e de nome próprio feminino.',
        ],
        exemplos: [
          '✔ Vou à festa de formatura.',
          '✘ Vou à pé para o trabalho. (pé é masculino)',
          '✘ Entreguei o documento à ela. (pronome pessoal)',
        ],
        pegadinha:
          'Na dúvida entre "a" e "à", faça o teste do masculino e confira se o verbo pede a preposição "a".',
      },
      {
        titulo: '9. Colocação pronominal',
        explicacao: 'Posição do pronome oblíquo (me, te, se, o, a, lhe, nos...) em relação ao verbo.',
        regras: [
          'Próclise (antes do verbo) é obrigatória com palavra negativa ("não me disse"), advérbio, pronome relativo/indefinido/interrogativo e conjunção subordinativa ("que", "se").',
          'Ênclise (depois do verbo): início de frase, depois de vírgula e imperativo afirmativo ("Entregue-me o relatório").',
          'Mesóclise (no meio do verbo): só em futuro do presente ou do pretérito, quando o verbo abre a oração ("Dar-lhe-ei a resposta").',
          'Na norma-padrão, não se começa frase com pronome oblíquo.',
        ],
        exemplos: ['✔ Não me avisaram do prazo.', '✔ Avise-me do prazo.', '✘ Me avise do prazo. (norma-padrão)'],
      },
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
      {
        numero: 6,
        enunciado: 'Assinale a alternativa em que "mal" e "mau" foram empregados corretamente:',
        alternativas: [
          'O mal policial agiu de mal fé.',
          'Ele passou mal, mas não é mau profissional.',
          'O mau cheiro o fez passar mau.',
          'Mal chegou, saiu de mal humor, pois estava mau.',
          'Ela é uma mal pessoa e passou mau.',
        ],
      },
      {
        numero: 7,
        enunciado: 'Assinale a alternativa em que o uso de "por que / porque / porquê / por quê" está correto:',
        alternativas: [
          'Não sei porque ele faltou.',
          'Ele faltou por que estava doente.',
          'Você faltou por quê?',
          'Ninguém soube o por que da falta.',
          'Por que ele faltou, ninguém sabe o porque.',
        ],
      },
      {
        numero: 8,
        enunciado: 'Em "Embora estivesse cansado, o guarda concluiu a ronda", a oração iniciada por "embora" expressa ideia de:',
        alternativas: ['causa.', 'condição.', 'concessão.', 'conclusão.', 'finalidade.'],
      },
      {
        numero: 9,
        enunciado: 'Assinale a alternativa em que a colocação do pronome está de acordo com a norma-padrão:',
        alternativas: [
          'Me entregue o relatório hoje.',
          'Entregaram-me o relatório ontem.',
          'Não entregaram-me o relatório.',
          'Que entregaram-me o relatório?',
          'Entregarei-lhe o relatório amanhã.',
        ],
      },
      {
        numero: 10,
        enunciado: 'Assinale a alternativa em que o verbo está de acordo com a regência da norma-padrão:',
        alternativas: [
          'Os candidatos aspiravam o cargo de guarda.',
          'O comandante visa a segurança da cidade e obedece as ordens.',
          'Prefiro estudar do que perder tempo.',
          'Ele chegou na delegacia às oito horas.',
          'A equipe assistiu ao treinamento e obedeceu ao regulamento.',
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
