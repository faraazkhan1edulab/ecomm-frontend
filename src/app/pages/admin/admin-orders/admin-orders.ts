import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth';
import { environment } from '../../../../enviorments/enviorment';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSnackBarModule,
    MatExpansionModule,
  ],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders {

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(MatSnackBar);

  environment = environment;
  orders: any[] = [];
  expandedOrderId: number | null = null;

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.auth.getAdminOrders().subscribe({
      next: (res: any) => {
        this.orders = res || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  toggleOrder(order: any) {

    if (this.expandedOrderId === order.id) {
      this.expandedOrderId = null;
      return;
    }

    this.expandedOrderId = order.id;
    if (!order.items) {
      this.auth.getAdminOrderDetails(order.id).subscribe({
        next: (res: any) => {
          order.items = res.items;
          order.shipping_address = res.order.shipping_address;
          this.cdr.detectChanges();
        }, error: (err) => {
          console.log(err);
        }
      });
    }
  }

  saveStatus(order: any) {

    const payload = { order_status: order.order_status,payment_status: order.payment_status };

    this.auth.updateOrderStatus(order.id, payload).subscribe({
      next: (res: any) => {
        this.snackbar.open(res.message || 'Order updated successfully','Close',
          {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }
        );
      },
      error: (err) => {
        console.log(err);
      }
    });

  }




}
