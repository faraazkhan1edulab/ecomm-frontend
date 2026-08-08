import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditCategoryDialog } from '../edit-category-dialog/edit-category-dialog';
import { AddCategoryDialog } from '../add-category-dialog/add-category-dialog';


@Component({
  selector: 'app-categories',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  categories: any[] = [];
  private auth = inject(AuthService);
  private snackbar = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef);
  private dialog = inject(MatDialog);

  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.auth.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res;
        console.log(this.categories);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  editCategory(category: any) {
    const dialogRef = this.dialog.open(EditCategoryDialog, {
      width: '500px',
      data: category,
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms'
    })
    dialogRef.afterClosed().subscribe(result => {
      if(result){
        this.snackbar.open('Category Updated Successfully...', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
      this.getCategories();
    });
    console.log('Edit Category:', category);
  }


  deleteCategory(id: number) {
    if (!confirm('Are you sure you want to delete this category?')) {
      return
    }

    this.auth.deleteCategories(id).subscribe({
      next: (res: any) => {
        this.snackbar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });

        this.getCategories();
      },
      error: (err) => {
        console.log(err);
        this.snackbar.open('Failed to delete category', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
    });
  }

  openAddCategoryDialog(){
    const dialogRef = this.dialog.open(AddCategoryDialog, {
      width: '480px',
      disableClose: true,
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms'
    });
    this.getCategories();
  }
}
