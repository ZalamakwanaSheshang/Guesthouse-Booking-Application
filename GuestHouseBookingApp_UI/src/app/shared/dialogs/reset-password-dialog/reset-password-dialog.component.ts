import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/core/services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-reset-password-dialog',
  templateUrl: './reset-password-dialog.component.html',
  styleUrls: ['./reset-password-dialog.component.css']
})
export class ResetPasswordDialogComponent {

  otp: string = "";
  newPassword: string = "";
  isLoading = false;

  constructor(
    private api: ApiService,
    private snack: MatSnackBar,
    private dialogRef: MatDialogRef<ResetPasswordDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { email: string }
  ) {}

  resetPassword() {
    this.isLoading = true;

    const payload = {
      email: this.data.email,
      otp: this.otp,
      newPassword: this.newPassword
    };

    this.api.post("Auth/reset-password", payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.snack.open("Password reset successful", "Close", { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: () => {
        this.isLoading = false;
        this.snack.open("Invalid OTP", "Close", { duration: 3000 });
      }
    });
  }
}
