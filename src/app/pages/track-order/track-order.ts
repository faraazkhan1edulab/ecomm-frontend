import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './track-order.html',
  styleUrl: './track-order.css',
})
export class TrackOrder {

  private route = inject(ActivatedRoute);
  orderId: number | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.orderId = id ? Number(id) : null;
  }
}
