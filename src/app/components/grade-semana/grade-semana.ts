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

  nomesDias = NOMES_DIAS;
  nomesCategorias = NOMES_CATEGORIAS;

  semana = signal<Compromisso[]>([]);
  carregando = signal(true);
  erro = signal('');

  resumo = signal<ResumoHoras | null>(null);

  totalHoras = computed(() => {
    const r = this.resumo();
    return r ? Object.values(r).reduce((soma, horas) => soma + horas, 0) : 0;
  });

  novo: CompromissoRequest = this.formularioVazio();
  errosForm = signal<string[]>([]);

  // O id do compromisso em edição (null = criando um novo)
  editandoId = signal<number | null>(null);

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
    this.service.resumo().subscribe((r) => this.resumo.set(r));
  }

  salvar(): void {
    const id = this.editandoId();

    // editando? PUT. Criando? POST. Os dois devolvem Observable<Compromisso>
    const requisicao =
      id !== null ? this.service.atualizar(id, this.novo) : this.service.criar(this.novo);

    requisicao.subscribe({
      next: () => {
        this.cancelar(); // limpa o formulário e sai do modo edição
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

  // joga os dados do card no formulário
  editar(c: Compromisso): void {
    this.editandoId.set(c.id);
    this.errosForm.set([]);
    this.novo = {
      titulo: c.titulo,
      dia: c.dia,
      inicio: c.inicio.slice(0, 5), // "07:00:00" → "07:00", o formato do <input type="time">
      fim: c.fim.slice(0, 5),
      categoria: c.categoria,
    };
  }

  // desiste da edição
  cancelar(): void {
    this.editandoId.set(null);
    this.novo = this.formularioVazio();
    this.errosForm.set([]);
  }

  apagar(id: number): void {
    if (!confirm('Apagar este compromisso?')) {
      return;
    }
    this.service.deletar(id).subscribe(() => {
      if (this.editandoId() === id) {
        this.cancelar(); // ← NOVO: apagou o que estava editando? sai do modo edição
      }
      this.carregar();
    });
  }

  doDia(dia: Dia): Compromisso[] {
    return this.semana().filter((c) => c.dia === dia);
  }

  private formularioVazio(): CompromissoRequest {
    return { titulo: '', dia: 'SEGUNDA', inicio: '', fim: '', categoria: 'PROFISSIONAL' };
  }
}
