import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { Header } from '../../components/header/header';
import { AuthService } from '../../services/auth';
import { environment } from '../../../enviorments/enviorment';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-product-catalog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Header,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './product-catalog.html',
  styleUrl: './product-catalog.css'
})
export class ProductCatalog implements OnInit {

  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private snackBar = inject(MatSnackBar);

  environment = environment;

  categories: any[] = [];
  filteredProducts: any[] = [];

  filters = {
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest'
  };

  ngOnInit(): void {


    this.getCategories();

    this.route.queryParams.subscribe(params => {

      this.filters.search = params['search'] || '';
      this.filters.category = params['category'] || '';

      this.loadProducts();

    });


  }

  getCategories(): void {


    this.auth.getCategories().subscribe({
      next: (res: any) => {

        this.categories = res || [];

        this.cdr.detectChanges();

      },
      error: (err: any) => {

        console.log(err);

      }

    });


  }

  loadProducts(): void {


    this.auth.getProductCatalog(this.filters).subscribe({
      next: (res: any) => {

        this.filteredProducts = res || [];

        this.cdr.detectChanges();

      },
      error: (err: any) => {

        console.log(err);

      }

    });


  }

  onFilterChange(): void {


    this.loadProducts();


  }

  viewProduct(product: any): void {


    this.router.navigate(['/product', product.id]);


  }

  addToCart(product: any): void {


    const data = {
      product_id: product.id,
      quantity: 1,
      price: product.price
    };

    this.auth.addToCart(data).subscribe({
      next: (res:any) => {
        this.auth.notifyCartChanged();
        this.snackBar.open(res.message || 'Product added to cart', 'View Cart',
          {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }).onAction().subscribe(() => {
            this.router.navigate(['/cart']);
          });

      },
      error: (err) => {
        this.snackBar.open('Failed to add product to cart', 'Close', { duration: 3000 });
        console.log(err);
      }

    });


  }

}
