export type Dia = 'SEGUNDA' | 'TERCA' | 'QUARTA' | 'QUINTA' | 'SEXTA' | 'SABADO' | 'DOMINGO';
export type Categoria = 'PROFISSIONAL' | 'ESPIRITUAL' | 'ATIVIDADE_FISICA' | 'ESTUDOS';

// o que a API DEVOLVE (igual ao CompromissoResponse do Java)
export interface Compromisso {
  id: number;
  titulo: string;
  dia: Dia;
  inicio: string;
  fim: string;
  categoria: Categoria;
}

// o que a API RECEBE no POST (igual ao CompromissoRequest do Java: sem id)
export interface CompromissoRequest {
  titulo: string;
  dia: Dia;
  inicio: string;
  fim: string;
  categoria: Categoria;
}

// o formato dos erros da API (igual ao ErroResponse do Java)
export interface ErroResponse {
  status: number;
  erro: string;
  detalhes: string[];
}
export type ResumoHoras = Record<Categoria, number>;
