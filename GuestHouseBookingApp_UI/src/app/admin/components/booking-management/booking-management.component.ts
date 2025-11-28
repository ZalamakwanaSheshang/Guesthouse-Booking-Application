import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { AdminBookingService } from '../../../core/services/admin-booking.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApproveDialogComponent } from '../approve-dialog/approve-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-booking-management',
  templateUrl: './booking-management.component.html',
  styleUrls: ['./booking-management.component.css'],
})
export class BookingManagementComponent implements AfterViewInit {
  displayedColumns = [
    'bookingId',
    'user',
    'guestHouse',
    'room',
    'bed',
    'checkInDate',
    'checkOutDate',
    'status',
    'actions',
  ];

  originalData: any[] = [];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // NEW — error message to show in UI
  errorMessage: string | null = null;

  constructor(
    private bookingSvc: AdminBookingService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngAfterViewInit() {
    this.loadBookings();
  }

  // =================================================
  // LOAD BOOKINGS
  // =================================================
  loadBookings() {
    this.errorMessage = null; // clear old error

    this.bookingSvc.getAllBookings().subscribe({
      next: (res) => {
        this.originalData = res;

        // Apply "Pending" as default filter
        if (!this.selectedBookingStatus) {
          this.selectedBookingStatus = 'Pending';
        }
        this.applyStatusFilter();

        // this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;

        if (res.length === 0) {
          this.errorMessage = 'No bookings found.';
        }
      },
      error: (err) => {
        console.error('BOOKING API ERROR:', err);
        this.errorMessage = 'Unable to fetch booking data. Please try again.';
      },
    });
  }

  // =================================================
  // REVIEW / APPROVE / REJECT
  // =================================================
  openReview(booking: any) {
    this.errorMessage = null;

    const ref = this.dialog.open(ApproveDialogComponent, {
      width: '400px',
      data: { ...booking },
    });

    ref.afterClosed().subscribe((result) => {
      if (!result) return;

      if (result && result.action) {
        // Prevent double actions
        if (booking.bookingStatus !== 'Pending') {
          this.errorMessage = 'Only pending bookings can be reviewed.';
          return;
        }

        this.bookingSvc
          .reviewBooking(booking.bookingId, {
            bookingStatus: result.action,
            adminRemarks: result.adminRemarks,
          })
          .subscribe({
            next: () => {
              this.snack.open(`Booking ${result.action}`, 'Close', {
                duration: 3000,
              });
              this.loadBookings();
            },
            error: () => {
              this.errorMessage = 'Failed to update booking. Please try again.';
            },
          });
      }
    });
  }

  // =================================================
  // DATE FILTER
  // =================================================
  startDate: Date | null = null;
  endDate: Date | null = null;

  applyDateFilter() {
    this.errorMessage = null;

    if (this.startDate && this.endDate && this.endDate < this.startDate) {
      this.errorMessage = 'End date cannot be earlier than start date.';
      return;
    }

    let filtered = this.originalData;

    if (this.startDate) {
      filtered = filtered.filter(
        (b) => new Date(b.checkInDate) >= new Date(this.startDate!)
      );
    }

    if (this.endDate) {
      filtered = filtered.filter(
        (b) => new Date(b.checkInDate) <= new Date(this.endDate!)
      );
    }

    if (filtered.length === 0) {
      this.errorMessage = 'No bookings found for selected date range.';
    }

    this.dataSource.data = filtered;
  }

  clearFilters() {
    this.startDate = null;
    this.endDate = null;
    this.selectedBookingStatus = null;

    this.loadBookings();
  }

  // =================================================
  // STATUS FILTER
  // =================================================
  // selectedBookingStatus: string | null = null;
  selectedBookingStatus: string | null = 'Pending';

  applyStatusFilter() {
    this.errorMessage = null;

    let data = [...this.originalData];

    if (this.selectedBookingStatus) {
      data = data.filter((b) => b.bookingStatus === this.selectedBookingStatus);
    }

    if (data.length === 0) {
      this.errorMessage = `No bookings found with status "${this.selectedBookingStatus}".`;
    }

    this.dataSource.data = data;
  }
}
