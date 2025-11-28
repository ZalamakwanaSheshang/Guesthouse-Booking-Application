import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//
import { LoginComponent } from './authentication/component/login/login.component';
import { AuthenticationGuard } from './core/guards/authentication.guard';
import { RoleGuard } from './core/guards/role.guard';

const routes: Routes = [
  // 1. PUBLIC ROUTES (Lazy-load the AuthModule)
  {
    path: 'authentication',
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        (m) => m.AuthenticationModule
      ),
  },

  // 2. PROTECTED ADMIN ROUTES (Lazy-load the AdminModule and protect with AuthGuard)
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module').then((m) => m.AdminModule),
  },

  // 3. PROTECTED USER ROUTES (Lazy-load the UserModule and protect with AuthGuard)
  {
    path: 'user',
    loadChildren: () => import('./user/user.module').then((m) => m.UserModule),
  },

  // 4. Fallback route
  {
    path: '',
    redirectTo: 'authentication/login',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
