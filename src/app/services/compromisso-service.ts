import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Compromisso } from '../models/compromisso';

@Injectable({ providedIn: 'root' })
export class CompromissoService {
  private http = inject(HttpClient);
  private api = 'http://localhost:8080/compromissos';

  listar(): Observable<Compromisso[]> {
    return this.http.get<Compromisso[]>(this.api);
  }
}
