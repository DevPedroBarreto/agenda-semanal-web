import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Categoria,
  Compromisso,
  CompromissoRequest,
  Dia,
  ErroResponse,
  ResumoHoras,
} from '../../models/compromisso';
import { NOMES_CATEGORIAS, NOMES_DIAS } from '../../models/rotulos';
import { CompromissoService } from '../../services/compromisso-service';

@Component({
  imports: [FormsModule],
  selector: 'app-grade-semana',
  styleUrl: './grade-semana.css',
  templateUrl: './grade-semana.html',
})
export class GradeSemana implements OnInit {
  private service = inject(CompromissoService);

  dias: Dia[] = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'];
  categorias: Categoria[] = ['PROFISSIONAL', 'ESPIRITUAL', 'ATIVIDADE_FISICA', 'ESTUDOS'];

  nomesDias = NOMES_DIAS; // ← NOVO: para o template usar os nomes bonitos
  nomesCategorias = NOMES_CATEGORIAS; // ← NOVO

  semana = signal<Compromisso[]>([]);
  carregando = signal(true);
  erro = signal('');

  resumo = signal<ResumoHoras | null>(null); // ← NOVO: null = ainda não chegou

  // ← NOVO: um valor CALCULADO a partir de outro signal
  totalHoras = computed(() => {
    const r = this.resumo();
    return r ? Object.values(r).reduce((soma, horas) => soma + horas, 0) : 0;
  });

  novo: CompromissoRequest = this.formularioVazio();
  errosForm = signal<string[]>([]);

  ngOnInit(): void {
    this.carregar();
  }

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
    this.service.resumo().subscribe((r) => this.resumo.set(r)); // ← NOVO: o resumo também se atualiza
  }

  salvar(): void {
    this.service.criar(this.novo).subscribe({
      next: () => {
        this.novo = this.formularioVazio();
        this.errosForm.set([]);
        this.carregar();
      },
      error: (e: HttpErrorResponse) => {
        const corpo = e.error as ErroResponse;
        if (corpo?.detalhes?.length) {
          this.errosForm.set(corpo.detalhes);
        } else {
          this.errosForm.set([corpo?.erro ?? 'Não foi possível salvar.']);
        }
      },
    });
  }

  apagar(id: number): void {
    if (!confirm('Apagar este compromisso?')) {
      return;
    }
    this.service.deletar(id).subscribe(() => this.carregar());
  }

  doDia(dia: Dia): Compromisso[] {
    return this.semana().filter((c) => c.dia === dia);
  }

  private formularioVazio(): CompromissoRequest {
    return { titulo: '', dia: 'SEGUNDA', inicio: '', fim: '', categoria: 'PROFISSIONAL' };
  }
}
