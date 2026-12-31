import { Categoria, Dia } from './compromisso';

// o que o banco guarda → o que o usuário lê
export const NOMES_DIAS: Record<Dia, string> = {
  SEGUNDA: 'Segunda',
  TERCA: 'Terça',
  QUARTA: 'Quarta',
  QUINTA: 'Quinta',
  SEXTA: 'Sexta',
  SABADO: 'Sábado',
  DOMINGO: 'Domingo',
};

export const NOMES_CATEGORIAS: Record<Categoria, string> = {
  PROFISSIONAL: 'Profissional',
  ESPIRITUAL: 'Espiritual',
  ATIVIDADE_FISICA: 'Atividade Física',
  ESTUDOS: 'Estudos',
};
