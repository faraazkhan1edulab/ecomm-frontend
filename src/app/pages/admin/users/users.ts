import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../../services/auth';
import { ChangeDetectorRef } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {

  users: any[] = [];

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(MatSnackBar);

  ngOnInit() {
    console.log("Users component loaded");
    this.getUsers();
  }

  ngOnDestroy() {
    console.log("Users component destroyed");
  }

  getUsers() {
    this.auth.getUsers().subscribe({
      next: (res: any) => {
        this.users = res;
        this.cdr.detectChanges();
        console.log(this.users);
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  changeStatus(id: number, status: string) {
    this.auth.updateUsers(id, status).subscribe({
      next: (res: any) => {
        console.log(res);
        this.getUsers();
        this.snackbar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
    });
  }
}
