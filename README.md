# Radar de Concursos Policiais — código-fonte

Projeto em **React + Vite + TypeScript** que recria o Radar de Concursos Policiais como
código. É a base do sistema de cursos do Thiago: dá para abrir, rodar, editar o
conteúdo e desenvolver em cima.

## Como rodar

Pré-requisito: Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente
`http://localhost:5173`).

Outros comandos:

```bash
npm run build    # gera a versão de produção em dist/
npm run preview  # serve a versão de produção localmente
```

## O que tem dentro

| Aba | Conteúdo |
| --- | --- |
| **Radar** | Cards dos editais de PM, PP e GCM no RN, PB, PE e CE, com vagas, salário, banca, inscrições, prova, status e link da fonte. Filtros por status e por estado. |
| **Plano** | Plano GCM Natal de 2h/dia: ciclo semanal, TAF 3x/semana, marcos de 30/60/90 dias e a Missão 1 com as 10 questões. |
| **Estudar** | As 8 matérias da base GCM, cada uma com resumo, o dia dela no ciclo, a lista "o que mais cai" e questões de fixação. |
| **Curso** | Planejamento do curso: como o conteúdo é produzido (fontes oficiais), trilhas (base comum + PM, PP e GCM), mercados e decisões pendentes. Preço e lançamento ainda não definidos. |

## Estrutura do projeto

```
radar-concursos-codigo/
├── index.html              # página base
├── package.json            # dependências e scripts
├── vite.config.ts          # configuração do Vite
├── tsconfig.json           # configuração do TypeScript
├── src/
│   ├── main.tsx            # entrada da aplicação
│   ├── App.tsx             # abas e layout geral
│   ├── index.css           # visual "dark glass" (cores em variáveis CSS)
│   ├── components/
│   │   ├── Radar.tsx       # aba Radar (editais + filtros)
│   │   ├── Plano.tsx       # aba Plano (ciclo, TAF, marcos, Missão 1)
│   │   ├── Estudar.tsx     # aba Estudar (matérias expansíveis)
│   │   └── Curso.tsx       # aba Curso (planejamento)
│   └── data/
│       ├── types.ts        # tipos compartilhados (ex.: Questao)
│       ├── editais.ts      # todos os editais do radar
│       ├── plano.ts        # ciclo semanal, TAF, marcos e Missão 1
│       ├── estudar.ts      # resumos e questões das 8 matérias
│       └── curso.ts        # modelo, trilhas, mercados e pendências
└── README.md
```

## Como editar o conteúdo

Todo o conteúdo editável vive em `src/data/` — não precisa mexer nos componentes
para atualizar textos.

- **Adicionar ou atualizar um edital:** edite `src/data/editais.ts`. Cada edital é
  um objeto com `concurso`, `orgao`, `estado`, `vagas`, `salario`, `banca`, `nivel`,
  `inscricoes`, `prova`, `taxa` (opcional), `status`, `notas` (lista de observações)
  e `fonte` (opcional, com `rotulo` e `url`). Marque o alvo principal com
  `alvoPrincipal: true` e mercados do curso com `mercadoCurso: true`. Ao atualizar,
  mude também a data em `atualizadoEm`.
- **Mudar o plano de estudos:** edite `src/data/plano.ts` (`cicloSemanal`, `taf`,
  `marcos`, `missao1`).
- **Editar uma matéria:** edite `src/data/estudar.ts` — resumo, dia da semana,
  lista "o que mais cai" e questões de fixação.
- **Planejar o curso:** edite `src/data/curso.ts` — modelo de referência, trilhas,
  mercados e decisões pendentes.

Regras de conteúdo que o projeto segue:

- **Só fatos oficiais.** Expectativa é expectativa — nunca apresente uma previsão
  como fato (ex.: GCM Natal tem ~130 vagas *previstas*, sem banca/data oficiais).
- **Sem gabarito.** As questões não têm resposta neste projeto de propósito: a
  correção é feita no chat com o Robson. Não adicione campo de resposta.
- **Resumos de Direito só com o texto oficial.** Cite apenas artigos e regras que
  constam na CF/88 e na Lei 13.022/2014. Detalhe sem confirmação deve ser marcado
  como "a confirmar no texto oficial", nunca inventado.

## Dados

Editais verificados em **09/12/2026**. Fontes de checagem: Gran Cursos, Estratégia,
Qconcursos, Folha Dirigida, sites das bancas (Cebraspe, IDECAN, AOCP) e Diários
Oficiais.

## Tecnologias

- React 18 + TypeScript
- Vite 5
- CSS puro (sem framework de CSS), visual dark glass
- Sem dependências de dados externas: todo o conteúdo é local, em `src/data/`
