import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Categoria,
  Compromisso,
  CompromissoRequest,
  Dia,
  ErroResponse,
} from '../../models/compromisso';
import { CompromissoService } from '../../services/compromisso-service';

@Component({
  imports: [FormsModule], // ← NOVO: habilita o [(ngModel)] no template
  selector: 'app-grade-semana',
  styleUrl: './grade-semana.css',
  templateUrl: './grade-semana.html',
})
export class GradeSemana implements OnInit {
  private service = inject(CompromissoService);

  dias: Dia[] = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'];
  categorias: Categoria[] = ['PROFISSIONAL', 'ESPIRITUAL', 'ATIVIDADE_FISICA', 'ESTUDOS']; // ← NOVO: para o select

  semana = signal<Compromisso[]>([]);
  carregando = signal(true);
  erro = signal('');

  // ← NOVO: os dados do formulário, ligados aos campos com [(ngModel)]
  novo: CompromissoRequest = this.formularioVazio();

  // ← NOVO: as mensagens de erro do formulário
  errosForm = signal<string[]>([]);

  ngOnInit(): void {
    this.carregar();
  }

  // ← NOVO: a busca saiu do ngOnInit para um método próprio, para ser reaproveitada
  carregar(): void {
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

  // ← NOVO: o POST
  salvar(): void {
    this.service.criar(this.novo).subscribe({
      next: () => {
        this.novo = this.formularioVazio(); // limpa o formulário
        this.errosForm.set([]); // apaga os erros antigos
        this.carregar(); // busca a lista de novo, já com o compromisso novo
      },
      error: (e: HttpErrorResponse) => {
        const corpo = e.error as ErroResponse; // o seu ErroResponse do Spring!
        if (corpo?.detalhes?.length) {
          this.errosForm.set(corpo.detalhes); // erros de validação: um por campo
        } else {
          this.errosForm.set([corpo?.erro ?? 'Não foi possível salvar.']); // conflito, horário...
        }
      },
    });
  }

  // ← NOVO: o DELETE
  apagar(id: number): void {
    if (!confirm('Apagar este compromisso?')) {
      return;
    }
    this.service.deletar(id).subscribe(() => this.carregar());
  }

  doDia(dia: Dia): Compromisso[] {
    return this.semana().filter((c) => c.dia === dia);
  }

  // ← NOVO: o formulário em branco, com valores iniciais nos selects
  private formularioVazio(): CompromissoRequest {
    return { titulo: '', dia: 'SEGUNDA', inicio: '', fim: '', categoria: 'PROFISSIONAL' };
  }
}
