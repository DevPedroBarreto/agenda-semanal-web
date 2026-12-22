export type Dia = 'SEGUNDA' | 'TERCA' | 'QUARTA' | 'QUINTA' | 'SEXTA' | 'SABADO' | 'DOMINGO';
export type Categoria = 'PROFISSIONAL' | 'ESPIRITUAL' | 'ATIVIDADE_FISICA' | 'ESTUDOS';

export interface Compromisso {
  id: number;
  titulo: string;
  dia: Dia;
  inicio: string;
  fim: string;
  categoria: Categoria;
}
