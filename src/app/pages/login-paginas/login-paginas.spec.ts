import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginPaginas } from './login-paginas';

describe('LoginPaginas', () => {
  let component: LoginPaginas;
  let fixture: ComponentFixture<LoginPaginas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPaginas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginPaginas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
