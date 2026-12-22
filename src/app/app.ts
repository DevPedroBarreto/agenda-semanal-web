import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GradeSemana } from './components/grade-semana/grade-semana';

@Component({
  imports: [GradeSemana],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('agenda-semanal-web');
}
