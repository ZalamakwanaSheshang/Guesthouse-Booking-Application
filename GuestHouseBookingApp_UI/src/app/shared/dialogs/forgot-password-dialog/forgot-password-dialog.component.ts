import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/core/services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-forgot-password-dialog',
  templateUrl: './forgot-password-dialog.component.html',
  styleUrls: ['./forgot-password-dialog.component.css'],
})
export class ForgotPasswordDialogComponent {
  email: string = '';
  isLoading = false;

  constructor(
    private api: ApiService,
    private snack: MatSnackBar,
    private dialogRef: MatDialogRef<ForgotPasswordDialogComponent>
  ) {}

  sendOtp() {
    if (!this.email) return;

    this.isLoading = true;

    this.api.post('Auth/forgot-password', { email: this.email }).subscribe({
      next: () => {
        this.isLoading = false;
        this.snack.open('OTP sent to your email', 'Close', { duration: 3000 });
        this.dialogRef.close(this.email); // return email to next dialog
      },
      error: () => {
        this.isLoading = false;
        this.snack.open('Email not found', 'Close', { duration: 3000 });
      },
    });
  }
}
