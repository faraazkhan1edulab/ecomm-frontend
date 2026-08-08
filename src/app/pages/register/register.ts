import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { environment } from '../../../enviorments/enviorment';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit, OnDestroy {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  environment = environment;
  hidePassword = true;
  products: any[] = [];
  categories: any[] = [];
  featuredProducts: any[] = [];
  private autoScrollInterval: any;

  registerForm = this.fb.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.getProducts();
    this.getCategories();
    this.startAutoScroll();
  }

  ngOnDestroy(): void {
    if (this.autoScrollInterval) 
    {
      clearInterval(this.autoScrollInterval);
    }
  }

  getProducts() 
  {
    this.auth.getProducts().subscribe({
      next: (res: any) => {
        this.products = res || [];
        this.featuredProducts = this.products.slice(0, 8);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  getCategories() 
  {
    this.auth.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res || [];
        this.cdr.detectChanges()
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  private startAutoScroll() 
  {
    this.autoScrollInterval = setInterval(() => 
    {
      const productCarousel = document.querySelector('.products-carousel') as HTMLElement;
      const categoryCarousel = document.querySelector('.categories-carousel') as HTMLElement;

      if (productCarousel) 
      {
        productCarousel.scrollBy({ left: 260, behavior: 'smooth' });
        if (productCarousel.scrollLeft + productCarousel.clientWidth >= productCarousel.scrollWidth - 5) 
        {
          productCarousel.scrollTo({ left: 0,behavior: 'smooth' });           
        }

      }

      if (categoryCarousel) 
      {
        categoryCarousel.scrollBy({ left: 220, behavior: 'smooth' });
        if (categoryCarousel.scrollLeft + categoryCarousel.clientWidth >= categoryCarousel.scrollWidth - 5)
        {
          categoryCarousel.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
    }, 3000);
  }

  register() 
  {
    if (this.registerForm.invalid) 
    {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.auth.register(this.registerForm.value).subscribe({
      next: (res: any) => {

        alert('Registration Successful');
        this.router.navigate(['/login']);

      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
