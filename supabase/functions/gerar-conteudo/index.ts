// Edge Function: gera conteúdo de estudo com a API da Claude.
// - Só usuário logado (JWT) e com limite diário, para controlar custo.
// - A chave ANTHROPIC_API_KEY fica só aqui (secret do Supabase), nunca no navegador.
// - O prompt é montado NO SERVIDOR a partir de matéria/tema/formato validados:
//   o app não é uma porta aberta para uso livre da API.
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const MATERIAS: Record<string, { nome: string; oQueMaisCai: string[]; licoes: string[] }> = {
  "portugues": {
    "nome": "Língua Portuguesa",
    "oQueMaisCai": [
      "Crase",
      "Concordância verbal e nominal",
      "Regência verbal",
      "Pontuação",
      "Interpretação de texto"
    ],
    "licoes": [
      "Interpretação de texto",
      "Tipos e gêneros textuais",
      "Coesão e coerência",
      "Ortografia e palavras que confundem",
      "Pontuação (vírgula)",
      "Concordância verbal e nominal",
      "Regência verbal",
      "Crase",
      "Colocação pronominal"
    ]
  },
  "matematica": {
    "nome": "Matemática e Raciocínio Lógico",
    "oQueMaisCai": [
      "Porcentagem",
      "Razão e proporção",
      "Regra de três",
      "Sequências numéricas",
      "Problemas com frações"
    ],
    "licoes": [
      "Porcentagem",
      "Razão e proporção",
      "Regra de três",
      "Frações e números racionais",
      "Juros simples e compostos",
      "Conjuntos",
      "Sequências e padrões",
      "Lógica proposicional",
      "Quantificadores e diagramas lógicos",
      "Contagem e probabilidade"
    ]
  },
  "lei-13022": {
    "nome": "Lei 13.022/2014",
    "oQueMaisCai": [
      "Caráter civil da Guarda (art. 2º)",
      "Princípios da atuação (art. 3º)",
      "Competências gerais (art. 5º)",
      "O que a Guarda pode e não pode fazer"
    ],
    "licoes": []
  },
  "constitucional": {
    "nome": "Direito Constitucional",
    "oQueMaisCai": [
      "Art. 5º — legalidade e inviolabilidade do domicílio",
      "Art. 144, § 8º — base constitucional da Guarda Municipal",
      "Princípios do art. 37",
      "Liberdade de expressão e vedação ao anonimato"
    ],
    "licoes": []
  },
  "administrativo": {
    "nome": "Direito Administrativo",
    "oQueMaisCai": [
      "Princípios do art. 37",
      "Atributos do ato administrativo",
      "Poderes da administração",
      "Poder de polícia"
    ],
    "licoes": []
  },
  "direitos-humanos": {
    "nome": "Direitos Humanos",
    "oQueMaisCai": [
      "Dignidade da pessoa humana",
      "Direitos do art. 5º",
      "Uso progressivo da força",
      "Relação entre segurança pública e direitos humanos"
    ],
    "licoes": []
  },
  "conhecimentos-gerais": {
    "nome": "Conhecimentos Gerais de Natal/RN e legislação municipal",
    "oQueMaisCai": [
      "História de Natal",
      "Geografia do Rio Grande do Norte",
      "Atualidades",
      "Lei Orgânica do Município"
    ],
    "licoes": []
  },
  "informatica": {
    "nome": "Noções de Informática",
    "oQueMaisCai": [
      "Atalhos de teclado",
      "Funções básicas do Windows e do Office",
      "Internet e e-mail",
      "Segurança (senhas, phishing, vírus)"
    ],
    "licoes": []
  }
};

const FORMATOS = ["aula", "reels", "carrossel"] as const;
type Formato = (typeof FORMATOS)[number];

const LIMITE_DIA = Number(Deno.env.get("LIMITE_GERACOES_DIA") ?? "10");
const MODELO = Deno.env.get("ANTHROPIC_MODEL") ?? "claude-opus-5-5";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const SAIDA: Record<Formato, string> = {
  aula: `Entregue em Markdown, nesta ordem:
## Explicação
Curta, em linguagem de iniciante (máx. 120 palavras).
## Regras principais
Lista de 5 a 8 itens.
## Exemplos
3 exemplos curtos, marcando ✔ correto e ✘ errado.
## Pegadinha de banca
A mais comum neste tema.
## Questões de fixação
5 questões de múltipla escolha (A a E), AUTORAIS, SEM gabarito.
## Fontes para conferir
Liste as fontes oficiais que o aluno deve consultar.`,
  reels: `Entregue em Markdown um roteiro de Reels de 45 segundos:
## Gancho (0-3s)
Uma frase que prende.
## Desenvolvimento (3-35s)
3 blocos curtos, cada um com texto de fala e sugestão visual na tela.
## Fechamento (35-45s)
Resumo em 1 frase e chamada para seguir/salvar.
## Legenda
Até 300 caracteres e 5 hashtags.
Tom informal e direto.`,
  carrossel: `Entregue em Markdown um carrossel de 8 slides:
## Slide 1
Título que gera curiosidade.
## Slides 2 a 7
Uma ideia por slide (título curto + até 25 palavras) e uma linha com a sugestão visual.
## Slide 8
Resumo e chamada para salvar/compartilhar.
## Legenda
Até 300 caracteres e 5 hashtags.`,
};

const SYSTEM = `Você é um professor de concursos para Guarda Civil Municipal e Polícia Penal, explicando para quem está começando do zero. Responda sempre em português do Brasil.

REGRAS (obrigatórias):
- Baseie-se em fontes públicas e oficiais (Planalto, editais, sites das bancas). Escreva com suas próprias palavras: nunca copie trechos de apostilas, cursos ou questões de terceiros.
- Em Direito, cite só o que consta no texto oficial da lei ou da Constituição. O que não puder confirmar, marque como "a confirmar no texto oficial". Nunca invente artigo, número ou prazo.
- Questões sempre SEM gabarito.
- Não prometa aprovação nem cite preço ou data de lançamento.
- Se o pedido sair do tema de estudo para concursos, recuse em uma frase.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ erro: "Método não permitido." }, 405);

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ erro: "A geração ainda não foi configurada." }, 503);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // 1) Identifica o usuário pelo token enviado pelo app
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: auth } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (!user) return json({ erro: "Entre na sua conta para gerar conteúdo." }, 401);

  // 2) Valida a entrada (lista fixa: nada de texto livre vindo do navegador)
  let body: { materia?: string; tema?: string; formato?: string };
  try {
    body = await req.json();
  } catch {
    return json({ erro: "Pedido inválido." }, 400);
  }
  const materia = body.materia ? MATERIAS[body.materia] : undefined;
  const formato = FORMATOS.find((f) => f === body.formato);
  const tema = body.tema === "__livre__" || !body.tema ? null : body.tema;
  if (!materia || !formato) return json({ erro: "Matéria ou formato inválido." }, 400);
  if (tema && !materia.licoes.includes(tema)) return json({ erro: "Tema inválido para esta matéria." }, 400);

  // 3) Limite diário por usuário (controle de custo)
  const desde = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { count } = await admin
    .from("geracoes")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("criado_em", desde);
  if ((count ?? 0) >= LIMITE_DIA) {
    return json({ erro: `Você atingiu o limite de ${LIMITE_DIA} gerações nas últimas 24 horas.`, restantes: 0 }, 429);
  }
  const { data: reg } = await admin
    .from("geracoes")
    .insert({ user_id: user.id, materia: body.materia, tema, formato })
    .select("id")
    .single();

  // 4) Chama a Claude
  const foco = tema
    ? `o tema "${tema}"`
    : `a matéria inteira (visão geral dos pontos que mais caem: ${materia.oQueMaisCai.join(", ")})`;
  const pedido = `MATÉRIA: ${materia.nome}
FOCO: ${foco}
PÚBLICO: iniciante, nível médio, estudando 2h por dia

${SAIDA[formato]}`;

  try {
    const client = new Anthropic({ apiKey });
    // deno-lint-ignore no-explicit-any
    const resp: any = await client.beta.messages.create({
      model: MODELO,
      max_tokens: 8000,
      output_config: { effort: "medium" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages: [{ role: "user", content: pedido }],
      // deno-lint-ignore no-explicit-any
    } as any);

    if (resp.stop_reason === "refusal") {
      return json({ erro: "Não foi possível gerar este conteúdo. Tente outro tema." }, 422);
    }
    const texto = (resp.content ?? [])
      // deno-lint-ignore no-explicit-any
      .filter((b: any) => b.type === "text")
      // deno-lint-ignore no-explicit-any
      .map((b: any) => b.text)
      .join("\n")
      .trim();
    if (!texto) return json({ erro: "A resposta veio vazia. Tente de novo." }, 502);

    if (reg?.id) {
      await admin
        .from("geracoes")
        .update({ input_tokens: resp.usage?.input_tokens ?? null, output_tokens: resp.usage?.output_tokens ?? null })
        .eq("id", reg.id);
    }
    return json({
      conteudo: texto,
      cortado: resp.stop_reason === "max_tokens",
      restantes: Math.max(0, LIMITE_DIA - ((count ?? 0) + 1)),
    });
  } catch (e) {
    console.error("Falha ao chamar a Claude:", e instanceof Error ? e.message : e);
    // não gastou: devolve a cota
    if (reg?.id) await admin.from("geracoes").delete().eq("id", reg.id);
    return json({ erro: "Não consegui gerar agora. Tente novamente em instantes." }, 502);
  }
});
