import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { ChangeDetectorRef } from '@angular/core';
import { environment } from '../../../enviorments/enviorment';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatBadgeModule,
    RouterLink
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  environment = environment;

  userName: string = "";
  cartItems: any[] = [];
  cartCount = 0;

  ngOnInit() {
    const user = this.auth.getUser();
    console.log(user);

    if (user) {
      this.userName = user.first_name + " " + user.last_name;
    }

    if (this.isLoggedIn()) {
      this.loadCart();
      this.auth.cartChanged$.subscribe(() => { this.loadCart(); });
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  loadCart() {
    this.auth.getCart().subscribe({
      next: (res: any) => {
        this.cartItems = res || [];
        this.cartCount = this.cartItems.reduce((sum: number, item: any) => sum + item.quantity, 0);
        this.cdr.detectChanges();
      },
      error: (err) => { console.log(err); }
    });
  }

  increase(item: any) {
    item.quantity++
    this.auth.updateCartItem(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
  }

  decrease(item: any) {
    item.quantity--;
    this.auth.updateCartItem(item.id, { quantity: item.quantity }).subscribe(() => this.loadCart());
  }

  remove(item: any) {
    this.auth.removeCartItem(item.id).subscribe(() => this.loadCart());
  }

  get cartTotal(): number {
    return this.cartItems.reduce((sum: number, item: any) => sum + Number(item.price) * item.quantity, 0);
  }

  openCartPage() {
    this.router.navigate(['/cart']);
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
