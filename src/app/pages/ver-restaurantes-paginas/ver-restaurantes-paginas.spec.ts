import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerRestaurantesPaginas } from './ver-restaurantes-paginas';

describe('VerRestaurantesPaginas', () => {
  let component: VerRestaurantesPaginas;
  let fixture: ComponentFixture<VerRestaurantesPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerRestaurantesPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerRestaurantesPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
