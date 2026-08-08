import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';

import { AuthService } from '../../services/auth';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { environment } from '../../../enviorments/enviorment';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  products:any[] = [];
  categories:any[] = [];
  hidePassword = true;
  environment = environment;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  ngOnInit(){
    this.getCategories();
    this.getProducts();
  }

  getProducts(){
    this.auth.getProducts().subscribe({
      next: (res:any) => {
        const active = res.filter((p: any) => p.status === 'active'); this.products = [...active, ...active];
        this.cdr.detectChanges();
      }
    });
  }

  getCategories(){
    this.auth.getCategories().subscribe({
      next: (res:any) => {
        const active = res.filter((c: any) => c.status === 'active'); this.categories = [...active, ...active];
        this.cdr.detectChanges();
      }
    });
  }

  login(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return
    }

    this.auth.login(this.loginForm.value).subscribe({
      next: (res:any) => {
        console.log("response",res);
        this.auth.login(this.loginForm.value).subscribe({
          next: (res:any) => {
            this.auth.saveLogin(res.token,res.user);
            if(res.user.role === "admin"){
              this.router.navigate(['/admin']);
            }
            else{
              this.router.navigate(['/home']);
            }
          },
          error: (err) => {
            console.log(err);
          }
        });
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
