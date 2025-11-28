import { Component, OnInit, ViewChild } from '@angular/core';
import { MasterDataService } from '../../../../core/services/master-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { BedDialogComponent } from '../../dialog/bed-dialog/bed-dialog.component';

import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MaterialModule } from 'src/app/shared/material.module';

@Component({
  selector: 'app-bed',
  templateUrl: './bed.component.html',
  styleUrls: ['./bed.component.css'],
})
export class BedComponent implements OnInit {
  displayedColumns = [
    'bedId',
    'bedName',
    'bedNo',
    'guestHouse',
    'room',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  guestHouses: any[] = [];
  rooms: any[] = [];

  selectedGuestHouseId: number | null = null;
  selectedRoomId: number | null = null;

  constructor(
    private master: MasterDataService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadGuestHouses();
    this.loadAllBeds();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  loadGuestHouses() {
    this.master.getGuestHouses().subscribe((res) => {
      this.guestHouses = res;
    });
  }

  onGuestHouseChange() {
    this.rooms = [];
    this.selectedRoomId = null;

    if (!this.selectedGuestHouseId) {
      this.loadAllBeds();
      return;
    }

    this.master
      .getRoomsByGuestHouse(this.selectedGuestHouseId)
      .subscribe((res) => {
        this.rooms = res;
      });
  }

  onRoomChange() {
    if (!this.selectedRoomId) {
      this.loadAllBeds();
      return;
    }

    this.master.getBedsByRoom(this.selectedRoomId).subscribe((res) => {
      this.dataSource.data = res;
    });
  }

  loadAllBeds() {
    this.master.getAllBeds().subscribe((res) => {
      this.dataSource.data = res;
    });
  }

  addBed() {
    const ref = this.dialog.open(BedDialogComponent, {
      width: '500px',
      data: {
        guestHouseId: this.selectedGuestHouseId,
        roomId: this.selectedRoomId,
      },
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.onRoomChange();
    });
  }

  editBed(bed: any) {
    const ref = this.dialog.open(BedDialogComponent, {
      width: '500px',
      data: bed,
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.onRoomChange();
    });
  }

  deleteBed(id: number) {
    if (!confirm('Delete this bed?')) return;

    this.master.deleteBed(id).subscribe(() => {
      this.snack.open('Bed deleted', 'Close', { duration: 2000 });
      this.onRoomChange();
    });
  }

  clearFilters() {
    this.selectedGuestHouseId = null;
    this.selectedRoomId = null;
    this.rooms = [];
    this.loadAllBeds(); // reload ALL beds

    if (this.paginator) {
      this.paginator.firstPage();
    }
  }
}
