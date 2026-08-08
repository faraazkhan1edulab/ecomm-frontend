import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { Header } from '../../components/header/header';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../enviorments/enviorment';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    Header,
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(MatSnackBar);

  environment = environment;
  isPlacingOrder = false;
  cartItems: any[] = [];

  checkoutForm = this.fb.group({
    shipping_address: ['', Validators.required],
    payment_method: ['COD', Validators.required]
  });

  ngOnInit() {

    this.loadCart();

  }

  loadCart() {

    this.auth.getCart().subscribe({
      next: (res: any) => {

        this.cartItems = res || [];

        this.cdr.detectChanges();

      },
      error: (err) => {

        console.log(err);

      }

    });

  }

  get subtotal(): number {

    return this.cartItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

  }

  get discount(): number {

    return this.subtotal >= 5000 ? this.subtotal * 0.10 : 0;

  }

  get totalAmount(): number {

    return this.subtotal - this.discount;

  }

  placeOrder() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    if (this.cartItems.length === 0) { this.snackbar.open('Your cart is empty', 'Close', { duration: 3000 }); return; }

    this.isPlacingOrder = true; 
    
    const payload = { shipping_address: this.checkoutForm.value.shipping_address, payment_method: this.checkoutForm.value.payment_method };

    this.auth.checkout(payload).subscribe({
      next: (res: any) => { 
        this.isPlacingOrder = false; 
        this.snackbar.open(res.message, 'Close', { 
          duration: 3000, 
          horizontalPosition: 'center', 
          verticalPosition: 'top' 
        }); 
        this.auth.notifyCartChanged(); 
        this.router.navigate(['/order-success', res.orderId]); 
      },
      error:(err) => {
        this.isPlacingOrder = false;
        console.log(err);
        this.snackbar.open('Failed to place order', 'Close', { duration: 3000, horizontalPosition: 'center', verticalPosition: 'top' });
      }
    })
  }

}
