import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule,
} from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-approve-dialog',
  templateUrl: './approve-dialog.component.html',
  styleUrls: ['./approve-dialog.component.css'],
})
export class ApproveDialogComponent {
  form = this.fb.group({
    action: ['Approved', Validators.required],
    adminRemarks: [''],
  });

  constructor(
    private dialogRef: MatDialogRef<ApproveDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder
  ) {}

  close() {
    this.dialogRef.close();
  }
  submit() {
    this.dialogRef.close({
      action: this.form.value.action,
      adminRemarks: this.form.value.adminRemarks,
    });
  }
}
