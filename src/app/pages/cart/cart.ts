import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Header } from '../../components/header/header';
import { AuthService } from '../../services/auth';
import { environment } from '../../../enviorments/enviorment';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    Header,
    RouterLink,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  environment = environment;

  cartItems: any[] = [];

  ngOnInit() {
    console.log('Cart ngOnInit');
    this.loadCart();
  }

  loadCart() {
    this.auth.getCart().subscribe({
      next: (res: any) => {
        this.cartItems = res
        console.log("response", res)
        this.cdr.detectChanges();
      }
    });
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.auth.updateCartItem(item.id, { quantity: item.quantity })
      .subscribe(() => this.cdr.detectChanges());
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.auth.updateCartItem(item.id, { quantity: item.quantity })
        .subscribe(() => this.cdr.detectChanges());
    }
  }

  removeItem(item: any) {
    this.auth.removeCartItem(item.id)
      .subscribe(() => {
        this.cartItems = this.cartItems.filter(i => i.id !== item.id);
        this.cdr.detectChanges();
      });
  }

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  }

  get discount(): number {
    return this.subtotal >= 5000 ? this.subtotal * 0.10 : 0;
  }

  get totalAmount(): number {
    return this.subtotal - this.discount;
  }
}
