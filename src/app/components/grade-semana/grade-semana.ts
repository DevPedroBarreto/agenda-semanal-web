import { Component } from '@angular/core';
import { Compromisso, Dia } from '../../models/compromisso';

@Component({
  imports: [],
  selector: 'app-grade-semana',
  styleUrl: './grade-semana.css',
  templateUrl: './grade-semana.html',
})
export class GradeSemana {
  dias: Dia[] = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'];

  semana: Compromisso[] = [
    {
      id: 1,
      titulo: 'Trabalho',
      dia: 'SEGUNDA',
      inicio: '07:00:00',
      fim: '17:00:00',
      categoria: 'PROFISSIONAL',
    },

    {
      id: 2,
      titulo: 'Faculdade',
      dia: 'TERCA',
      inicio: '17:40:00',
      fim: '18:40:00',
      categoria: 'ESTUDOS',
    },

    {
      id: 3,
      titulo: 'Campo',
      dia: 'QUARTA',
      inicio: '19:00:00',
      fim: '21:00:00',
      categoria: 'ESPIRITUAL',
    },
    {
      id: 4,
      titulo: 'Pedalar',
      dia: 'QUINTA',
      inicio: '19:00:00',
      fim: '21:00:00',
      categoria: 'ATIVIDADE_FISICA',
    },
    {
      id: 5,
      titulo: 'Nadar',
      dia: 'SEXTA',
      inicio: '19:00:00',
      fim: '21:00:00',
      categoria: 'ATIVIDADE_FISICA',
    },
    {
      id: 6,
      titulo: 'Campo',
      dia: 'SABADO',
      inicio: '09:15:00',
      fim: '11:00:00',
      categoria: 'ESPIRITUAL',
    },
    {
      id: 7,
      titulo: 'Campo',
      dia: 'DOMINGO',
      inicio: '09:15:00',
      fim: '11:00:00',
      categoria: 'ESPIRITUAL',
    },
  ];
  doDia(dia: Dia): Compromisso[] {
    return this.semana.filter((c) => c.dia === dia);
  }
}
