import { Component, OnInit, ViewChild } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-booking-history',
  templateUrl: './booking-history.component.html',
  styleUrls: ['./booking-history.component.css'],
})
export class BookingHistoryComponent implements OnInit {
  displayedColumns: string[] = [
    'bookingId',
    'guestHouseName',
    'roomNo',
    'bedNo',
    'checkInDate',
    'checkOutDate',
    'bookingStatus',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);
  originalData: any[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  selectedStatus = 'All';
  searchText = '';
  startDate: Date | null = null;
  endDate: Date | null = null;

  constructor(
    private bookingService: BookingService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  loadBookings() {
    this.bookingService.getMyBookings().subscribe((res) => {
      this.originalData = res;
      // this.dataSource.data = res;
      this.applyFilters();
    });
  }

  applyFilters() {
    let data = [...this.originalData];

    // Status Filter
    if (this.selectedStatus !== 'All') {
      data = data.filter(
        (x) =>
          (x.bookingStatus || '').toLowerCase() ===
          this.selectedStatus.toLowerCase()
      );
    }

    // Text Search (GH, Room, Bed)
    if (this.searchText.trim() !== '') {
      const q = this.searchText.toLowerCase();
      data = data.filter(
        (x) =>
          (x.guestHouseName || '').toLowerCase().includes(q) ||
          (x.roomName || '').toLowerCase().includes(q) ||
          (x.bedNo || '').toLowerCase().includes(q)
      );
    }

    // Date Filter (CheckIn)
    if (this.startDate) {
      const s = new Date(this.startDate).getTime();
      data = data.filter((x) => new Date(x.checkInDate).getTime() >= s);
    }

    if (this.endDate) {
      const e = new Date(this.endDate).getTime();
      data = data.filter((x) => new Date(x.checkInDate).getTime() <= e);
    }

    this.dataSource.data = data;
  }

  clearFilters() {
    this.selectedStatus = 'All';
    this.searchText = '';
    this.startDate = null;
    this.endDate = null;
    this.applyFilters();
  }

  cancelBooking(id: number) {
    this.snack.open('Processing cancellation...', '', { duration: 800 });

    this.bookingService.cancelBooking(id).subscribe({
      next: () => {
        this.snack.open('Booking cancelled successfully', 'Close', {
          duration: 2500,
          panelClass: 'snack-success',
        });
        this.loadBookings();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to cancel booking';
        this.snack.open(msg, 'Close', {
          duration: 3000,
          panelClass: 'snack-error',
        });
      },
    });
  }
}
