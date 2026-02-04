import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; 

import { FormsModule, NgForm } from '@angular/forms';

import { AuthService } from '../../services/auth-service';
import { Spinner } from '../../Components/spinner/spinner';


@Component({
  selector: 'app-login-page',
  standalone: true, 
  imports: [RouterModule, FormsModule, Spinner],
  templateUrl: './login-paginas.html',
  styleUrl: './login-paginas.scss'
})
export class LoginPagina {
  errorLogin = false;
  authService = inject(AuthService);
  router = inject(Router); 
  isLoading = false;

  async login(form: NgForm) {
    this.errorLogin = false;
    
    if (!form.value.restaurantName || !form.value.password) {
      this.errorLogin = true;
      return;
    }

    this.isLoading = true;

    const loginExitoso = await this.authService.login(form.value);
    
    this.isLoading = false;

    if (loginExitoso) {
      this.router.navigate(['/perfiles']); 
    } else {
      this.errorLogin = true;
    }
  }
}