import { Component, OnInit, ViewChild } from '@angular/core';
import { MasterDataService } from '../../../../core/services/master-data.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomDialogComponent } from '../../dialog/room-dialog/room-dialog.component';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-room',
  templateUrl: './room.component.html',
  styleUrls: ['./room.component.css'],
})
export class RoomComponent implements OnInit {
  displayedColumns: string[] = [
    'roomId',
    'roomName',
    'roomNo',
    'guestHouse',
    'roomDescription',
    'activeStatus',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  guestHouses: any[] = [];
  allRooms: any[] = [];

  selectedGuestHouseId: number | null = null;

  constructor(
    private master: MasterDataService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadGuestHouses();
    this.loadAllRooms();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadAllRooms();
  }

  loadGuestHouses() {
    this.master.getGuestHouses().subscribe((res) => {
      this.guestHouses = res;
    });
  }

  loadAllRooms() {
    this.master.getAllRooms().subscribe((res) => {
      this.allRooms = res;
      this.dataSource.data = res;
      this.dataSource.paginator = this.paginator;
    });
  }

  filterByGuestHouse() {
    if (!this.selectedGuestHouseId) {
      this.loadAllRooms();
      return;
    }

    this.master
      .getRoomsByGuestHouse(this.selectedGuestHouseId)
      .subscribe((res) => {
        this.dataSource.data = res;
      });
  }

  addRoom() {
    const ref = this.dialog.open(RoomDialogComponent, {
      width: '500px',
      data: { guestHouseId: this.selectedGuestHouseId },
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.filterByGuestHouse();
    });
  }

  editRoom(room: any) {
    const ref = this.dialog.open(RoomDialogComponent, {
      width: '500px',
      data: room,
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.filterByGuestHouse();
    });
  }

  deleteRoom(id: number) {
    if (!confirm('Delete this room?')) return;

    this.master.deleteRoom(id).subscribe(() => {
      this.snack.open('Room deleted', 'Close', { duration: 2000 });
      this.filterByGuestHouse();
    });
  }

  // Active Status
  selectedStatus: string | null = null;

  applyStatusFilter() {
    let data = [...this.allRooms];

    if (this.selectedStatus) {
      data = data.filter((x) => x.activeStatus === this.selectedStatus);
    } else {
      this.loadAllRooms();
      return;
    }

    this.dataSource.data = data;
  }

  clearFilters() {
    this.selectedGuestHouseId = null;
    this.selectedStatus = null;

    // Reload all data
    this.loadAllRooms();
  }
}
