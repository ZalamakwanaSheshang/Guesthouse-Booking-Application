import { Component } from '@angular/core';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css'],
})
export class AdminLayoutComponent {
  title = 'Admin';

  username = localStorage.getItem('username') ?? 'User';

  constructor(private auth: AuthenticationService, private router: Router) {}

  logout() {
    this.auth.logout();
  }
}

// import { Component, ViewChild } from '@angular/core';
// import { MatSidenav } from '@angular/material/sidenav';
// import { Router } from '@angular/router';
// import { AuthenticationService } from 'src/app/core/services/authentication.service';

// @Component({
//   selector: 'app-admin-layout',
//   templateUrl: './admin-layout.component.html',
//   styleUrls: ['./admin-layout.component.css'],
// })
// export class AdminLayoutComponent {
//   title = 'Welcome To SkillStack';

//   // Get a reference to the MatSidenav component in the template
//   @ViewChild('sidenav') sidenav!: MatSidenav;

//   // Method to toggle the sidebar (open/close)
//   toggleSidenav() {
//     this.sidenav.toggle();
//   }

//   constructor(private auth: AuthenticationService, private router: Router) {}

//   logout() {
//     this.auth.logout();
//     this.router.navigate(['/login']);
//   }

//   // Define navigation items with their display name and router path
//   // navItems = [
//   //   { label: '', route: '', icon: '' },
//   //   { label: '', route: '', icon: '' },
//   //   { label: '', route: '', icon: '' },
//   //   { label: '', route: '', icon: '' },
//   // ];
// }
