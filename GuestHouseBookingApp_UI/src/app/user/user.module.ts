import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing.module';
import { MaterialModule } from '../shared/material.module';

import { UserLayoutComponent } from './components/user-layout/user-layout.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { AdminRoutingModule } from '../admin/admin-routing.module';
import { AppRoutingModule } from '../app-routing.module';

@NgModule({
  declarations: [UserLayoutComponent, UserDashboardComponent],
  imports: [CommonModule, MaterialModule, UserRoutingModule],
})
export class UserModule {}
