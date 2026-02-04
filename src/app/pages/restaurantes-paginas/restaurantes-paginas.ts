
import { Component, OnInit, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { User } from '../../interfaces/user';
import { AuthService } from '../../services/auth-service';
import { UsersService } from '../../services/user-service';

@Component({
  selector: 'app-restaurants-page',
  imports: [RouterModule, FormsModule ],
  templateUrl: './restaurantes-paginas.html',
  styleUrl: './restaurantes-paginas.scss',
})
export class Restaurante implements OnInit{
 
    ngOnInit(): void {
      this.userService.getusers();
    }
    authservice = inject(AuthService);
    userService = inject(UsersService);
    user = input.required<User>();
    router = inject (Router)
  
  

  viewMenu(id: number) {
    Swal.fire({
      title: " ¿Desea ver el menu?",
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonText: "Sí, ver menú",
      cancelButtonText: "Cancelar"
    }).then((result: { isConfirmed: any; }) => {
      if (result.isConfirmed) {
        this.router.navigate(['/ver-restaurante', id]);
      }
    });


  }
}