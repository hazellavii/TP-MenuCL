import { Component, inject, OnInit, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';


import { AuthService } from '../../services/auth-service';
import { UsersService } from '../../services/user-service';
import { Spinner } from '../../Components/spinner/spinner';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RouterModule, FormsModule, Spinner],
  templateUrl: './register-paginas.html',
  styleUrl: './register-paginas.scss',
})
export class RegisterPagina implements OnInit {
  usersService = inject(UsersService);
  authService = inject(AuthService);
  router = inject(Router);
  
  isLoading = false;
  errorRegister = false;
  isEditing = false;

  userData: any = {
    restaurantName: '',
    firstName: '',
    lastName: '',
    address: '',
    phoneNumber: '',
    password: '',
    password2: ''
  };

  form = viewChild<NgForm>('registerForm');

  async ngOnInit() {
    if (this.router.url.includes('/perfiles/edit')) {
      this.isEditing = true;
      await this.loadUserData();
    }
  }

  async loadUserData() {
    this.isLoading = true;
    try {
      const userId = this.authService.getUserId();
      if (userId) {
        const user = await this.usersService.getUsersbyId(userId);
        if (user) {

          this.userData = {
            id: user.id, 
            restaurantName: user.restaurantName,
            firstName: user.firstName,
            lastName: user.lastName,
            address: user.address,
            phoneNumber: user.phoneNumber,
            password: '', 
            password2: ''
          };
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      this.isLoading = false;
    }
  }

  async register(form: NgForm) {
    this.errorRegister = false;
    

    if (form.value.password !== form.value.password2) {
      alert("Las contraseñas no coinciden");
      return;
    }

    this.isLoading = true;

    try {
      let result;

      if (this.isEditing) {
        const updateData = { 
          ...form.value, 
          id: this.userData.id,
          userName: form.value.firstName 
        };
        
        result = await this.usersService.updateUser(updateData);
        
        if (result) {
          this.router.navigate(['/perfiles']); 
        } else {
          this.errorRegister = true;
        }

      } else {
        result = await this.usersService.register(form.value);
        
        if (result) {
          this.router.navigate(["/login"]);
        } else {
          this.errorRegister = true;
        }
      }

    } catch (error) {
      console.error("Error:", error);
      this.errorRegister = true;
    } finally {
      this.isLoading = false;
    }
  }
}