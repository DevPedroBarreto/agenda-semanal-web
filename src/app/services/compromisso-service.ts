import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Compromisso, CompromissoRequest, ResumoHoras } from '../models/compromisso';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CompromissoService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/compromissos`;

  listar(): Observable<Compromisso[]> {
    return this.http.get<Compromisso[]>(this.api);
  }

  criar(novo: CompromissoRequest): Observable<Compromisso> {
    return this.http.post<Compromisso>(this.api, novo);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
  atualizar(id: number, dados: CompromissoRequest): Observable<Compromisso> {
    return this.http.put<Compromisso>(`${this.api}/${id}`, dados); // PUT /compromissos/5
  }

  resumo(): Observable<ResumoHoras> {
    // ← NOVO
    return this.http.get<ResumoHoras>(`${this.api}/resumo`); // GET /compromissos/resumo
  }
}
