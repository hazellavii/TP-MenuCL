import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterPaginas } from './register-paginas';

describe('RegisterPaginas', () => {
  let component: RegisterPaginas;
  let fixture: ComponentFixture<RegisterPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
