import { Component, OnInit, ViewChild } from '@angular/core';
import { MasterDataService } from '../../../../core/services/master-data.service';
import { MatDialog } from '@angular/material/dialog';
import { GuestHouseDialogComponent } from '../guest-house-dialog/guest-house-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-guest-house',
  templateUrl: './guest-house.component.html',
  styleUrls: ['./guest-house.component.css'],
})
export class GuestHouseComponent implements OnInit {
  // This array defines the column IDs and their display order.
  // The strings must match the 'matColumnDef' values in the HTML.
  displayedColumns: string[] = [
    'guestHouseId',
    'guestHouseName',
    'guestHouseAddress',
    'contactEmail',
    'contactNumber',
    'activeStatus',
    'actions',
  ];

  guestHouses: any[] = [];

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(
    private master: MasterDataService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.load();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  load() {
    this.master.getGuestHouses().subscribe((res) => {
      this.guestHouses = res;
      this.dataSource.data = res;
      this.dataSource.paginator = this.paginator;
    });
  }

  add() {
    const ref = this.dialog.open(GuestHouseDialogComponent, {
      width: '500px',
      data: null,
    });
    ref.afterClosed().subscribe((res) => {
      if (res) this.load();
    });
  }

  edit(item: any) {
    const ref = this.dialog.open(GuestHouseDialogComponent, {
      width: '500px',
      data: item,
    });
    ref.afterClosed().subscribe((res) => {
      if (res) this.load();
    });
  }

  delete(id: number) {
    if (!confirm('Delete guest house?')) return;
    this.master.deleteGuestHouse(id).subscribe(() => {
      this.snack.open('Deleted', 'Close', { duration: 2000 });
      this.load();
    });
  }

  // Active Status Filter
  selectedStatus: string | null = null;
  applyStatusFilter() {
    let data = [...this.guestHouses]; // Always start from full data

    if (this.selectedStatus) {
      data = data.filter((x) => x.activeStatus === this.selectedStatus);
    }

    this.dataSource.data = data;
  }
}
