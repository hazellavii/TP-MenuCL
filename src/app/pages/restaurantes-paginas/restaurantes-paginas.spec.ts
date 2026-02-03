import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestaurantesPaginas } from './restaurantes-paginas';

describe('RestaurantesPaginas', () => {
  let component: RestaurantesPaginas;
  let fixture: ComponentFixture<RestaurantesPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestaurantesPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RestaurantesPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
