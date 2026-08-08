import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../enviorments/enviorment'
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [
    Header,
    RouterLink,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private snackBar = inject(MatSnackBar);

  categories: any[] = [];
  featuredProducts: any[] = [];
  environment = environment;

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.auth.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res.filter((c: any) => c.status === 'active');
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadProducts() {
    this.auth.getProducts().subscribe({
      next: (res: any) => {
        this.featuredProducts = res.filter((p: any) => p.status === 'active').slice(0, 8);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  shopCategory(category: any) {
    this.router.navigate(['/category', category.id]);
  }

  viewProduct(product: any) {
    this.router.navigate(['/product', product.id]);
  }

  addToCart(product: any) {
    const data = { product_id: product.id, quantity: 1, price: product.price };
    this.auth.addToCart(data).subscribe({
      next: (res: any) => {
        this.auth.notifyCartChanged();
       this.snackBar.open( res.message || 'Product added to cart', 'View Cart', 
        { 
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top' 
        }).onAction().subscribe(() => 
          { 
            this.router.navigate(['/cart']); 
          });
      },
      error: (err) => {
        this.snackBar.open( 'Failed to add product to cart', 'Close', { duration: 3000 } );
        console.log(err);
      }
    });
  }
}
