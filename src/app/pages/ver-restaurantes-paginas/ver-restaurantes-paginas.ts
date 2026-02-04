import { CommonModule } from "@angular/common";
import { Component, OnInit, inject, signal } from "@angular/core"; 
import { ActivatedRoute, Router, RouterModule } from "@angular/router";

import { Product } from "../../interfaces/product";
import { User } from "../../interfaces/user";
import { CategoriesService } from "../../services/category-service";
import { UsersService } from "../../services/user-service";
import { Category } from "../../interfaces/category";
import { ProductService } from "../../services/product-service";

@Component({
  selector: 'app-ver-restaurante',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ver-restaurantes-paginas.html',
  styleUrl: './ver-restaurantes-paginas.scss',
})
export class VerRestaurante implements OnInit {
logout: any;
deleteProduct: any;
deleteCategory: any;
deleteUser(arg0: number) {
throw new Error('Method not implemented.');
}
  
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private usersService = inject(UsersService);
  private restaurantService = inject(ProductService);
  private categoriesService = inject(CategoriesService);

  isLoading = signal<boolean>(true);
  user = signal<User | undefined>(undefined);
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  selectedCategoryId = signal<number | null>(null);

  get filteredProducts() {
    const selectedId = this.selectedCategoryId();
    const currentProducts = this.products();

    if (selectedId === null) {
      return currentProducts; 
    }
    return currentProducts.filter(p => p.categoryId === selectedId);
  }
  

  async ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('idRestaurant');

    if (idParam) {
      const id = Number(idParam); 
      if (!isNaN(id)) {
        await this.loadData(id);
      } else {
        console.error("El ID de la URL no es un número válido");
        this.isLoading.set(false);
      }
    } else {
      console.error("No se encontró el parámetro 'idRestaurant' en la URL");
      this.isLoading.set(false);
    }
  }

  async loadData(id: number) {
    this.isLoading.set(true);
    try {
      let restaurantUser = this.usersService.users.find(r => r.id === id);
      
      if (!restaurantUser) {
        restaurantUser = await this.usersService.getUsersbyId(id);
      }
      this.user.set(restaurantUser);

      const prods = await this.restaurantService.getProductbyrestaurant(id);
      this.products.set(prods || []);

      await this.categoriesService.getCategoriesByRestaurant(id);
      this.categories.set(this.categoriesService.categories());

    } catch (error) {
      console.error("Error cargando el menú del restaurante:", error);
    } finally {
      this.isLoading.set(false);
    }
  }

  selectCategory(categoryId: number | null) {
    this.selectedCategoryId.set(categoryId);
  }

  calculateFinalPrice(product: Product): number {
    const discount = product.discount || 0;
    if (discount > 0) {
      return product.price - (product.price * (discount / 100));
    }
    return product.price;
  }

  volver() {
    this.router.navigate(['/restaurante']);
  }
}