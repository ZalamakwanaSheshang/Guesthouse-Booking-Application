import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { StatusPipe } from './pipes/status.pipe';
import { BookingFormComponent } from './component/booking-form/booking-form.component';
import { BookingHistoryComponent } from './component/booking-history/booking-history.component';
import { MaterialModule } from './material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BedCalendarComponent } from './component/bed-calendar/bed-calendar.component';
import { UserProfileComponent } from './component/user-profile/user-profile.component';
import { ForgotPasswordDialogComponent } from './dialogs/forgot-password-dialog/forgot-password-dialog.component';
import { ResetPasswordDialogComponent } from './dialogs/reset-password-dialog/reset-password-dialog.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    StatusPipe,
    BookingFormComponent,
    BookingHistoryComponent,
    BedCalendarComponent,
    UserProfileComponent,
    ForgotPasswordDialogComponent,
    ResetPasswordDialogComponent,
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
  ],
  exports: [
    BookingFormComponent,
    BookingHistoryComponent,
    UserProfileComponent,
    RouterModule,
  ],
})
export class SharedModule {}
