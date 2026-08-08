import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './edit-product-dialog.html',
  styleUrl: './edit-product-dialog.css',
})
export class EditProductDialog {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private dialogRef = inject(MatDialogRef<EditProductDialog>);
  public data = inject(MAT_DIALOG_DATA);
  private snackbar = inject(MatSnackBar);

  categories: any[] = [];

  productForm = this.fb.group({
    product_name: ['', Validators.required],
    description: [''],
    price: [0, Validators.required],
    stock: [0, Validators.required],
    category_id: ['', Validators.required],
    brand: [''],
    sku: [''],
    image: [''],
    status: ['active', Validators.required]
  });

  constructor() {
    this.productForm.patchValue({
      product_name: this.data.product_name,
      description: this.data.description,
      price: this.data.price,
      stock: this.data.stock,
      category_id: this.data.category_id,
      brand: this.data.brand,
      sku: this.data.sku, image:
        this.data.image,
      status: this.data.status
    });
  }

  ngOnInit(){
    this.loadCategories();
  }

  loadCategories() {
    this.auth.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  close() {
    this.dialogRef.close(true);
  }

  updateProduct() {
    if (this.productForm.invalid) return;
    this.auth.updateProducts(this.data.id, this.productForm.value).subscribe({
      next: (res: any) => {
        this.dialogRef.afterClosed().subscribe(result => {
          if (result) {
            this.snackbar.open(res.message, 'Close', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top'
            });
          }
        });
        this.dialogRef.close(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
