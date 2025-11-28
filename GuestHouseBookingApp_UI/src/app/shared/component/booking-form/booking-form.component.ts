import { Component, OnInit } from '@angular/core';
import { MasterDataService } from '../../../core/services/master-data.service';
import { BookingService } from '../../services/booking.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css'],
})
export class BookingFormComponent implements OnInit {
  guestHouses: any[] = [];
  rooms: any[] = [];
  beds: any[] = [];
  bookedBedIds: number[] = [];
  today = new Date();

  form = this.fb.group({
    guestHouseId: [null, Validators.required],
    roomId: [null, Validators.required],
    bedId: [null, Validators.required],
    checkInDate: [null, Validators.required],
    checkOutDate: [null, Validators.required],
    bookingReason: ['', Validators.required],
  });

  constructor(
    private master: MasterDataService,
    private booking: BookingService,
    private snack: MatSnackBar,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadGuestHouses();
  }

  loadGuestHouses() {
    this.master.getGuestHouses().subscribe((res) => (this.guestHouses = res));
  }

  onGuestHouseChange() {
    this.rooms = [];
    this.beds = [];
    this.form.patchValue({ roomId: null, bedId: null });

    this.master
      .getRoomsByGuestHouse(this.form.value.guestHouseId!)
      .subscribe((res) => (this.rooms = res));
  }

  onRoomChange() {
    this.beds = [];
    this.form.patchValue({ bedId: null });

    this.master
      .getBedsByRoom(this.form.value.roomId!)
      .subscribe((res) => (this.beds = res));
  }

  checkAvailability() {
    const roomId = this.form.value.roomId;
    const checkIn = this.form.value.checkInDate;
    const checkOut = this.form.value.checkOutDate;

    if (!roomId || !checkIn || !checkOut) return;

    // Validation: Check-out must be after check-in
    if (new Date(checkOut) <= new Date(checkIn)) {
      this.snack.open('Check-out date must be after check-in date.', 'Close', {
        duration: 3500,
      });
      return;
    }

    const ci = this.toApiDate(checkIn);
    const co = this.toApiDate(checkOut);

    this.booking.checkBedAvailability(roomId, ci, co).subscribe({
      next: (res) => {
        this.bookedBedIds = res;
        if (res.length === this.beds.length) {
          this.snack.open(
            'All beds in this room are booked for these dates.',
            'Close',
            {
              duration: 4000,
            }
          );
        }
      },
      error: (err) => {
        this.snack.open(
          `Failed to check bed availability. Please try again. ${{ err }}`,
          'Close',
          {
            duration: 3000,
          }
        );
      },
    });
  }

  toApiDate(date: any): string {
    const d = new Date(date);

    // return yyyy-MM-dd without timezone or time
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  submit() {
    if (this.form.invalid) {
      this.snack.open('Please fill all required fields correctly.', 'Close', {
        duration: 3000,
      });
      return;
    }

    this.booking.createBooking(this.form.value).subscribe({
      next: () => {
        this.snack.open('Booking submitted successfully!', 'Close', {
          duration: 2500,
        });

        this.form.reset();

        const url = this.router.url;

        if (url.startsWith('/admin')) {
          this.router.navigate(['/admin/my-bookings']);
        } else {
          this.router.navigate(['/user/booking-history']);
        }
      },
      error: (err) => {
        if (err.status === 400) {
          this.snack.open(err.error || 'Invalid booking details.', 'Close', {
            duration: 3000,
          });
        } else {
          this.snack.open('Booking failed. Please try again later.', 'Close', {
            duration: 3000,
          });
        }
      },
    });
  }
}
