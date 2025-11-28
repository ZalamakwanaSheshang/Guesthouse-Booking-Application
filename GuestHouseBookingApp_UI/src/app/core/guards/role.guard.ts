import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthenticationService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    // const expectedRole = route.data['role'];
    // const userRole = this.auth.getRole();

    const expectedRole = (route.data['role'] as string).toLowerCase();
    const userRole = (this.auth.getRole() || '').toLowerCase();
    // const userRole = this.auth.getUserRole();

    if (expectedRole === userRole) return true;

    this.router.navigate(['/authentication/login']);
    // this.router.navigate(['/unauthorized']);
    return false;
  }
}
