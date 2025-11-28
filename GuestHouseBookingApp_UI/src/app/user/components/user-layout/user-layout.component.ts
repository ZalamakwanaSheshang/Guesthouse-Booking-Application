import { Component } from '@angular/core';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css'],
})
export class UserLayoutComponent {
  constructor(private auth: AuthenticationService) {}

  username = '';

  ngOnInit(): void {
    this.username = localStorage.getItem('username') ?? 'User';
  }

  logout() {
    this.auth.logout();
  }
}
