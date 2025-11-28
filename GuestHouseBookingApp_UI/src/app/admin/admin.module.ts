import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AdminRoutingModule } from './admin-routing.module';
import { MaterialModule } from '../shared/material.module';

// Components
import { AdminLayoutComponent } from './components/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BookingManagementComponent } from './components/booking-management/booking-management.component';
import { ApproveDialogComponent } from './components/approve-dialog/approve-dialog.component';
import { GuestHouseComponent } from './components/masters/guest-house/guest-house.component';
import { GuestHouseDialogComponent } from './components/masters/guest-house-dialog/guest-house-dialog.component';
import { RoomComponent } from './components/masters/room/room.component';
import { BedComponent } from './components/masters/bed/bed.component';
import { UsersComponent } from './components/masters/users/users.component';
import { RoomDialogComponent } from './components/dialog/room-dialog/room-dialog.component';
import { BedDialogComponent } from './components/dialog/bed-dialog/bed-dialog.component';
import { UsersDialogComponent } from './components/dialog/users-dialog/users-dialog.component';
import { NgChartsModule } from 'ng2-charts';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    DashboardComponent,
    BookingManagementComponent,
    ApproveDialogComponent,
    GuestHouseComponent,
    GuestHouseDialogComponent,
    RoomComponent,
    BedComponent,
    UsersComponent,
    RoomDialogComponent,
    BedDialogComponent,
    UsersDialogComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    NgChartsModule,
    // RouterModule.forChild(routes),
  ],
})
export class AdminModule {}
