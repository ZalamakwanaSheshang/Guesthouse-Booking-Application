import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MasterDataService } from '../../../../core/services/master-data.service';

@Component({
  selector: 'app-bed-dialog',
  templateUrl: './bed-dialog.component.html',
  styleUrls: ['./bed-dialog.component.css'],
})
export class BedDialogComponent implements OnInit {
  guestHouses: any[] = [];
  rooms: any[] = [];

  form = this.fb.group({
    guestHouseId: [null, Validators.required],
    roomId: [null, Validators.required],
    bedName: ['', Validators.required],
    bedNo: ['', Validators.required],
    bedDescription: [''],
  });

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private master: MasterDataService,
    private dialogRef: MatDialogRef<BedDialogComponent>
  ) {}

  ngOnInit(): void {
    this.master.getGuestHouses().subscribe((gh) => (this.guestHouses = gh));

    if (this.data?.bedId) {
      this.form.patchValue(this.data);

      // Load rooms for selected GH on edit
      this.master
        .getRoomsByGuestHouse(this.data.guestHouseId)
        .subscribe((r) => {
          this.rooms = r;
        });
    }

    // If opening from Room filter
    if (this.data?.guestHouseId) {
      this.form.patchValue({ guestHouseId: this.data.guestHouseId });
      this.master
        .getRoomsByGuestHouse(this.data.guestHouseId)
        .subscribe((res) => {
          this.rooms = res;
        });
    }

    if (this.data?.roomId) {
      this.form.patchValue({ roomId: this.data.roomId });
    }
  }

  onGuestHouseChange() {
    const ghId = this.form.value.guestHouseId;
    if (!ghId) return;

    this.master.getRoomsByGuestHouse(ghId).subscribe((res) => {
      this.rooms = res;
      this.form.patchValue({ roomId: null });
    });
  }

  save() {
    if (!this.data?.bedId) {
      this.master.createBed(this.form.value).subscribe(() => {
        this.dialogRef.close(true);
      });
    } else {
      this.master.updateBed(this.data.bedId, this.form.value).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
  }

  close() {
    this.dialogRef.close(false);
  }
}
