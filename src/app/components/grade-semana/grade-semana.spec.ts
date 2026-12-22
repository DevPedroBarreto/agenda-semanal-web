import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GradeSemana } from './grade-semana';

describe('GradeSemana', () => {
  let component: GradeSemana;
  let fixture: ComponentFixture<GradeSemana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradeSemana],
    }).compileComponents();

    fixture = TestBed.createComponent(GradeSemana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
