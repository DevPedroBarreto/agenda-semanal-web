import { Component, OnInit, inject, signal } from '@angular/core';
import { Compromisso, Dia } from '../../models/compromisso';
import { CompromissoService } from '../../services/compromisso-service';

@Component({
  imports: [],
  selector: 'app-grade-semana',
  styleUrl: './grade-semana.css',
  templateUrl: './grade-semana.html',
})
export class GradeSemana implements OnInit {
  private service = inject(CompromissoService); // pede o service ao Angular

  dias: Dia[] = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'];

  semana = signal<Compromisso[]>([]); // começa vazia; os dados chegam da API
  carregando = signal(true);
  erro = signal('');

  ngOnInit(): void {
    // roda quando o componente aparece na tela
    this.service.listar().subscribe({
      next: (lista) => {
        this.semana.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar a agenda. A API está ligada?');
        this.carregando.set(false);
      },
    });
  }

  doDia(dia: Dia): Compromisso[] {
    return this.semana().filter((c) => c.dia === dia); // semana() com parênteses: lê o valor
  }
}
