import { Routes } from "@angular/router";
import { Home } from "./Components/home/home";
import { CategoriaPagina } from "./pages/categoria-pagina/categoria-pagina";
import { onlyLoggedUserGuard } from "./guards/loggedusers";
import { LoginPagina } from "./pages/login-paginas/login-paginas";
import { Perfiles } from "./pages/perfiles-paginas/perfiles-paginas";
import { Productos } from "./pages/productos-paginas/productos-paginas";
import { RegisterPagina } from "./pages/register-paginas/register-paginas";
import { Restaurante } from "./pages/restaurantes-paginas/restaurantes-paginas";
import { VerRestaurante } from "./pages/ver-restaurantes-paginas/ver-restaurantes-paginas";


export const routes: Routes = [
    {
    path:"login",
    component:LoginPagina,
    },
   {
    path:"register",
    component:RegisterPagina,
   },
   {
    path:"restaurante",
    component:Restaurante,
   },
     {
    path:"ver-restaurante/:idRestaurant",
    component:VerRestaurante,
   },
    {
    path:"perfiles",
    component:Perfiles,
    canActivate: [onlyLoggedUserGuard]
   },
   {
    path: 'categoria-pagina/edit/:idCategory', 
    component: CategoriaPagina,
    canActivate: [onlyLoggedUserGuard] 
  },
  {
    path: 'productos/edit/:idProduct', 
    component: Productos,
    canActivate: [onlyLoggedUserGuard]
  },
   {
    path: 'perfiles/edit',
    component: RegisterPagina,
    canActivate: [onlyLoggedUserGuard]
  },
   {
    path:"**",
    component:Home,
   },

];