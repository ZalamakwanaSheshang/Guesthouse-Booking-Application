import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserLayoutComponent } from './components/user-layout/user-layout.component';
import { AuthenticationGuard } from './../core/guards/authentication.guard';
import { RoleGuard } from '../core/guards/role.guard';

import { BookingFormComponent } from '../shared/component/booking-form/booking-form.component';
import { BookingHistoryComponent } from '../shared/component/booking-history/booking-history.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { UserProfileComponent } from '../shared/component/user-profile/user-profile.component';

const routes: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    canActivate: [AuthenticationGuard, RoleGuard],
    data: { role: 'User' },
    children: [
      // Default page for user
      { path: 'dashboard', component: UserDashboardComponent },
      { path: 'booking-form', component: BookingFormComponent },
      { path: 'booking-history', component: BookingHistoryComponent },
      { path: 'profile', component: UserProfileComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
