import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MasterDataService } from '../../../../core/services/master-data.service';

@Component({
  selector: 'app-users-dialog',
  templateUrl: './users-dialog.component.html',
  styleUrls: ['./users-dialog.component.css'],
})
export class UsersDialogComponent {
  roles = ['Admin', 'User'];
  isEdit = false;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    emailId: ['', [Validators.required, Validators.email]],
    password: ['', this.data ? [] : [Validators.required]], // password optional in edit
    contactNumber: [''],
    role: ['', Validators.required],
  });

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<UsersDialogComponent>,
    private fb: FormBuilder,
    private master: MasterDataService
  ) {
    // If editing
    if (data) {
      this.isEdit = true;
      this.form.patchValue({ ...data, password: '' });
    }
  }

  save() {
    if (!this.isEdit) {
      // ADD USER
      this.master.createUser(this.form.value).subscribe(() => {
        this.dialogRef.close(true);
      });
    } else {
      // UPDATE USER
      const payload = { ...this.form.value };
      delete payload.password; // remove blank password
      this.master.updateUser(this.data.userId, payload).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
  }

  close() {
    this.dialogRef.close(false);
  }
}
