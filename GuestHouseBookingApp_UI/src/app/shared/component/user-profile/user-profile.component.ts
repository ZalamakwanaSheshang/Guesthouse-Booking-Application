import { AuthenticationService } from './../../../core/services/authentication.service';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/core/services/api.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css'],
})
export class UserProfileComponent implements OnInit {
  profile: any = {};
  pwd = { old: '', new: '' };

  constructor(
    private api: ApiService,
    private snack: MatSnackBar,
    private auth: AuthenticationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.api.get('User/profile').subscribe((res) => {
      this.profile = res;
    });
  }

  updateProfile() {
    if (!this.profile.firstName || !this.profile.lastName) {
      this.snack.open('First and Last Name are required', 'Close', {
        duration: 2500,
      });
      return;
    }

    this.api.put('User/profile', this.profile).subscribe({
      next: () => {
        this.snack.open('Profile updated successfully', 'Close', {
          duration: 2000,
        });
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update profile';
        this.snack.open(msg, 'Close', { duration: 2500 });
      },
    });
  }

  changePassword() {
    if (!this.pwd.old || !this.pwd.new) {
      this.snack.open('Both old and new passwords are required', 'Close', {
        duration: 2500,
      });
      return;
    }

    const payload = { oldPassword: this.pwd.old, newPassword: this.pwd.new };

    this.api.put('User/change-password', payload).subscribe({
      next: () => {
        this.snack.open('Password updated successfully', 'Close', {
          duration: 2000,
        });
        this.pwd = { old: '', new: '' };
      },
      error: (err) => {
        const msg = err?.error?.message || 'Password change failed';
        this.snack.open(msg, 'Close', { duration: 2500 });
      },
    });
  }

  logout() {
    this.auth.logout(); // clear token
    this.router.navigate(['/login']); // redirect
    this.snack.open('Logged out successfully', 'Close', { duration: 2000 });
  }
}
