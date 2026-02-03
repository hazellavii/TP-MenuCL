import { Routes } from "@angular/router";
import { Home } from "./Components/home/home";
import { CategoriaPagina } from "./pages/categoria-pagina/categoria-pagina";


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