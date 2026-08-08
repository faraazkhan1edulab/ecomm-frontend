import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth';
import { AddProductDialog } from '../add-product-dialog/add-product-dialog';
import { EditProductDialog } from '../edit-product-dialog/edit-product-dialog';
import { environment } from '../../../../enviorments/enviorment';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  private auth = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);
  private cdr = inject(ChangeDetectorRef);
  private snackbar = inject(MatSnackBar);

  products: any[] = [];
  environment = environment;

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.auth.getProducts().subscribe({
      next: (res: any) => {
        this.products = res;
        console.log(this.products);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err)
      }
    });
  }

  openAddProductDialog() {
    const dialogref = this.dialog.open(AddProductDialog, {
      width: '520px',
      disableClose: true,
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms'
    });

    dialogref.afterClosed().subscribe(result => {
      if (result) {
        this.snackbar.open(result.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
      this.getProducts();
    });
  }

  editProduct(product: any) {
    const dialogref = this.dialog.open(EditProductDialog, {
      width: '520px',
      disableClose: true,
      data: product,
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms'
    });

    dialogref.afterClosed().subscribe(result => {
      if (result) {
        this.getProducts();
      }
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Are you sure you want to delete this product?')) { return; }
    this.auth.deleteProducts(id).subscribe({
      next: (res: any) => {
        this.snackBar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        })
      }
    });
    this.getProducts();
  }
}
