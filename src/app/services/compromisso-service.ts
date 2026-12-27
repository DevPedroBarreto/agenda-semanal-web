import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Compromisso, CompromissoRequest } from '../models/compromisso';

@Injectable({ providedIn: 'root' })
export class CompromissoService {
  private http = inject(HttpClient);
  private api = 'http://localhost:8080/compromissos';

  listar(): Observable<Compromisso[]> {
    return this.http.get<Compromisso[]>(this.api);
  }

  criar(novo: CompromissoRequest): Observable<Compromisso> {
    return this.http.post<Compromisso>(this.api, novo); // POST /compromissos, com o JSON no corpo
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`); // DELETE /compromissos/5
  }
}
