import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilesPaginas } from './perfiles-paginas';

describe('PerfilesPaginas', () => {
  let component: PerfilesPaginas;
  let fixture: ComponentFixture<PerfilesPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilesPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilesPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
