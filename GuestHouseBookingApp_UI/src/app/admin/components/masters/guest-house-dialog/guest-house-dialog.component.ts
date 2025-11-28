import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MasterDataService } from '../../../../core/services/master-data.service';

@Component({
  selector: 'app-guest-house-dialog',
  templateUrl: './guest-house-dialog.component.html',
  styleUrls: ['./guest-house-dialog.component.css'],
})
export class GuestHouseDialogComponent {
  form = this.fb.group({
    guestHouseName: ['', Validators.required],
    guestHouseAddress: ['', Validators.required],
    contactEmail: ['', [Validators.required, Validators.email]],
    contactNumber: [''],
  });

  constructor(
    private fb: FormBuilder,
    private master: MasterDataService,
    private dialogRef: MatDialogRef<GuestHouseDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) this.form.patchValue(data);
  }

  close() {
    this.dialogRef.close();
  }

  save() {
    if (this.data) {
      this.master
        .updateGuestHouse(this.data.guestHouseId, this.form.value)
        .subscribe(() => this.dialogRef.close(true));
    } else {
      this.master
        .createGuestHouse(this.form.value)
        .subscribe(() => this.dialogRef.close(true));
    }
  }
}
