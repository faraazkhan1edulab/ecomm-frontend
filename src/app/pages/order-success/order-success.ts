import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './order-success.html',
  styleUrl: './order-success.css',
})
export class OrderSuccess {

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  orderId: number | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.orderId = id ? Number(id) : null;
  }

  continueShopping() {
    this.router.navigate(['/home']);
  }

  viewOrders() {
    this.router.navigate(['/orders']);
  }
}
