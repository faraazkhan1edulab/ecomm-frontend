import { CommonModule } from '@angular/common';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../../enviorments/enviorment';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './add-product-dialog.html',
  styleUrl: './add-product-dialog.css',
})
export class AddProductDialog {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private dialogRef = inject(MatDialogRef<AddProductDialog>);
  private cdr = inject(ChangeDetectorRef);

  categories: any[] = [];
  selectedFile!: File;
  uploadedFilename = '';
  environment = environment;
  isSaving = false;
  isUploading = false;

  productForm = this.fb.group({
    product_name: ['', Validators.required],
    description: [''],
    price: [0, Validators.required],
    stock: [0, Validators.required],
    category_id: ['', Validators.required],
    brand: [''],
    sku: [''],
    main_image: [''],
    status: ['active', Validators.required]
  });

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.auth.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res;
      }
    });
  }

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  uploadImage() {
    if (!this.selectedFile) return;
    this.isUploading = true;
    this.auth.uploadProductImage(this.selectedFile).subscribe({
      next: (res: any) => {
        this.uploadedFilename = res.filename;
        this.productForm.patchValue({ main_image: res.filename });
        console.log("uploadedFilename", res);
        this.isUploading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.isUploading = false;
      },
      complete: () => {
        console.log('Upload completed');
        this.isUploading = false;
      }
    });
  }

  addProduct() {
    if (this.productForm.invalid) return;
    this.isSaving = true;
    this.auth.addProducts(this.productForm.value).subscribe({
      next: (res: any) => {
        this.isSaving = false;
        this.dialogRef.close(res);
      },
      error: (error) => {
        this.isSaving = false;
        console.log(error);
      }
    });
  }

  close() {
    this.dialogRef.close(true);
  }
}
