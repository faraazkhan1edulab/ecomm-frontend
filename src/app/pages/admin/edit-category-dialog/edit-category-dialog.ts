import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-category-dialog',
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
  templateUrl: './edit-category-dialog.html',
  styleUrl: './edit-category-dialog.css',
})
export class EditCategoryDialog {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private dialogRef = inject(MatDialogRef<EditCategoryDialog>);
  public data = inject(MAT_DIALOG_DATA);
  private snackbar = inject(MatSnackBar);

  categoryForm = this.fb.group({
    category_name: ['', Validators.required],
    description: [''],
    image: [''],
    status: ['active', Validators.required]
  });

  constructor() {
    this.categoryForm.patchValue({
      category_name: this.data.category_name,
      description: this.data.description,
      image: this.data.image,
      status: this.data.status
    });
  }

  close() {
    this.dialogRef.close(false);
  }

  updateCategory() {
    if (this.categoryForm.invalid) return;

    this.auth.updateCategories(this.data.id, this.categoryForm.value).subscribe({
      next: (res: any) => {

        if (res.message == "Category updated successfully...") {
          this.dialogRef.afterClosed().subscribe(result => {
            if (result) {
              this.snackbar.open('Category Updated Successfully...', 'Close', {
                duration: 3000,
                horizontalPosition: 'center',
                verticalPosition: 'top'
              });
            }
          });
        }
        this.dialogRef.close(true);
      }
    });
  }
}
