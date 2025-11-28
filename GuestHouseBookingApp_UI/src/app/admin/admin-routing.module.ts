import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './components/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BookingManagementComponent } from './components/booking-management/booking-management.component';
import { GuestHouseComponent } from './components/masters/guest-house/guest-house.component';
import { RoomComponent } from './components/masters/room/room.component';
import { BedComponent } from './components/masters/bed/bed.component';
import { UsersComponent } from './components/masters/users/users.component';
import { AuthenticationGuard } from '../core/guards/authentication.guard';
import { RoleGuard } from '../core/guards/role.guard';
import { UserProfileComponent } from '../shared/component/user-profile/user-profile.component';
import { BookingFormComponent } from '../shared/component/booking-form/booking-form.component';
import { BookingHistoryComponent } from '../shared/component/booking-history/booking-history.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent, // This is the main shell component
    canActivate: [AuthenticationGuard, RoleGuard],
    data: { role: 'Admin' },
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'booking-management', component: BookingManagementComponent },
      { path: 'masters/guest-house', component: GuestHouseComponent },
      { path: 'masters/room', component: RoomComponent },
      { path: 'masters/bed', component: BedComponent },
      { path: 'masters/users', component: UsersComponent },
      { path: 'profile', component: UserProfileComponent },
      { path: 'book-room', component: BookingFormComponent },
      { path: 'my-bookings', component: BookingHistoryComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
