import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  stats: any = {
    totalUsers: 0,
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    lowStockProducts: []
  };

  ngOnInit(){
    this.loadDashboard();
  }

  loadDashboard() {
    this.auth.getDashboardStats().subscribe({ 
      next: (res: any) => {
        this.stats = res;
        console.log("res",res);
        this.cdr.detectChanges();
      },
      error:(error) => {
        console.log(error);
      }
    });
  }
}
