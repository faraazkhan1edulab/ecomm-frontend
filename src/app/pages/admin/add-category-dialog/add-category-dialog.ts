import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-category-dialog',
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
  templateUrl: './add-category-dialog.html',
  styleUrl: './add-category-dialog.css',
})
export class AddCategoryDialog {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private dialogRef = inject(MatDialogRef<AddCategoryDialog>);
  private snackbar = inject(MatSnackBar);

  categoryForm = this.fb.group({
    category_name: ['', Validators.required],
    description: [''],
    image: [''],
    status: ['active', Validators.required]
  });

  addCategory() {
    if (this.categoryForm.invalid) return;

    this.auth.addCategories(this.categoryForm.value).subscribe({
      next: (res: any) => {
       if(res.message == "Category added successfully..."){
         this.dialogRef.afterClosed().subscribe(result => {
          if (result) {
            this.snackbar.open(res.message, 'Close', {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top'
            });
          }
        });
       }
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  close() {
    this.dialogRef.close(true);
  }
}
