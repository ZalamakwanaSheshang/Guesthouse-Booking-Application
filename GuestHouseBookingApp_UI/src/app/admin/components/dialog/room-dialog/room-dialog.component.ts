import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { MasterDataService } from '../../../../core/services/master-data.service';

@Component({
  selector: 'app-room-dialog',
  templateUrl: './room-dialog.component.html',
  styleUrls: ['./room-dialog.component.css'],
})
export class RoomDialogComponent implements OnInit {
  guestHouses: any[] = [];

  form = this.fb.group({
    guestHouseId: [null, Validators.required],
    roomName: ['', Validators.required],
    roomNo: ['', Validators.required],
    roomDescription: [''],
  });

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private master: MasterDataService,
    private dialogRef: MatDialogRef<RoomDialogComponent>
  ) {}

  ngOnInit(): void {
    // Load Guest Houses
    this.master.getGuestHouses().subscribe((res) => {
      this.guestHouses = res;
    });

    // If editing, patch values
    if (this.data?.roomId) {
      this.form.patchValue(this.data);
    } else {
      // If room was added from specific GH
      if (this.data?.guestHouseId) {
        this.form.patchValue({ guestHouseId: this.data.guestHouseId });
      }
    }
  }

  save() {
    if (!this.data?.roomId) {
      this.master.createRoom(this.form.value).subscribe(() => {
        this.dialogRef.close(true);
      });
    } else {
      this.master
        .updateRoom(this.data.roomId, this.form.value)
        .subscribe(() => {
          this.dialogRef.close(true);
        });
    }
  }

  close() {
    this.dialogRef.close(false);
  }
}
