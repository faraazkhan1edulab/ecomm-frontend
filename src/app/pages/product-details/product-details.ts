import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { environment } from '../../../enviorments/enviorment';

@Component({
  selector: 'app-product-details',
  imports: [
    Header,
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  private route = inject(ActivatedRoute);
  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  environment = environment;

  product: any;
  quantity = 1;

  ngOnInit() {
    console.log(environment);
    console.log('baseUrl:', environment.baseUrl);
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct(id);
  }

  loadProduct(id: number) {
    this.auth.getById(id).subscribe({
      next: (res: any) => {
        console.log('Product details:', res);
        this.product = res[0];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  increaseQuantity() {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  get totalAmount() {
    if (!this.product) return 0;
    return Number(this.product.price) * this.quantity;
  }

  addToCart() {
    const data = { product_id: this.product.id,quantity: this.quantity,price: this.product.price};
    this.auth.addToCart(data).subscribe({
      next: (res: any) => {
        this.auth.notifyCartChanged();
        console.log(res);
        this.router.navigate(['/cart']);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  buyNow() {
    console.log('Buy now', this.product, this.quantity);
  }

}
