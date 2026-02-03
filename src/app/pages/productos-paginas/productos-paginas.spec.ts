import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductosPaginas } from './productos-paginas';

describe('ProductosPaginas', () => {
  let component: ProductosPaginas;
  let fixture: ComponentFixture<ProductosPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductosPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductosPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
