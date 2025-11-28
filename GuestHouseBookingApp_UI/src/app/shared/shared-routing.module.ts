import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingFormComponent } from './component/booking-form/booking-form.component';
import { BookingHistoryComponent } from './component/booking-history/booking-history.component';
import { UserProfileComponent } from './component/user-profile/user-profile.component';

const routes: Routes = [
  {
    path: 'booking-form',
    component: BookingFormComponent,
  },
  {
    path: 'booking-history',
    component: BookingHistoryComponent,
  },
  {
    path: 'user-profile',
    component: UserProfileComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SharedRoutingModule {}
