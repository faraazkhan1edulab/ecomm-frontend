import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth';
import { environment } from '../../../enviorments/enviorment';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  environment = environment;
  orders: any[] = [];
  expandedOrderId: number | null = null;

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.auth.getMyOrders().subscribe({
      next: (res:any) => {
        this.orders = res;
        this.cdr.detectChanges();
      },
      error:(err) => {
        console.log(err);
      }
    });
  }

  toggleOrder(order:any){

    if(this.expandedOrderId === order.id){
      this.expandedOrderId = null;
      return
    }

    this.expandedOrderId = order.id;
    if (!order.items) {

      this.auth.getOrderDetails(order.id).subscribe({
        next: (res:any) => {
          order.items = res.items;
          order.shipping_address = res.order.shipping_address;
          this.cdr.detectChanges();
        }
      });
    }
  }
}
