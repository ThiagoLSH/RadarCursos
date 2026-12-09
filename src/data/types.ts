/**
 * Tipos compartilhados dos dados do Radar.
 * Todo o conteúdo editável vive em src/data/*.ts — edite lá, não aqui.
 */

/** Uma questão de múltipla escolha. Sem gabarito: a correção é feita no chat com o Robson. */
export interface Questao {
  numero: number
  enunciado: string
  /** Alternativas na ordem A, B, C, D, E. */
  alternativas: string[]
}
