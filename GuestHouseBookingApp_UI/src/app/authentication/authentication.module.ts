import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthenticationRoutingModule } from './authentication-routing.module';
import { LoginComponent } from './component/login/login.component';
import { UpdatePasswordComponent } from './component/update-password/update-password.component';
import { ForgotPasswordComponent } from './component/forgot-password/forgot-password.component';

//------------------- Impotf of featured mpdule and other things ----------------------
import { ReactiveFormsModule } from '@angular/forms'; // Required for form handling

//-------------------------------- Angular Material -----------------------------------
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import{MatIconModule} from '@angular/material/icon';


@NgModule({
  declarations: [
    LoginComponent,
    UpdatePasswordComponent,
    ForgotPasswordComponent
  ],
  imports: [
    CommonModule,
    AuthenticationRoutingModule,

    // Other custom Imports
    ReactiveFormsModule,

    // Import of Angular Material
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    LoginComponent,
    UpdatePasswordComponent,
    ForgotPasswordComponent
  ]
})
export class AuthenticationModule { }
