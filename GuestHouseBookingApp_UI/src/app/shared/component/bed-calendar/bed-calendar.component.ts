import { Component, Input, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-bed-calendar',
  templateUrl: './bed-calendar.component.html',
  styleUrls: ['./bed-calendar.component.css'],
})
export class BedCalendarComponent implements OnInit {
  @Input() bedId!: number;

  bookedDates: Date[] = [];

  constructor(private bookingService: BookingService) {}

  dateClass = (date: Date) => {
    return this.isBooked(date) ? 'booked-date' : 'available-date';
  };

  ngOnInit(): void {
    if (this.bedId) {
      this.loadCalendar();
    }
  }

  loadCalendar() {
    this.bookingService.getBedCalendar(this.bedId).subscribe((res) => {
      this.bookedDates = this.expandRanges(res);
    });
  }

  expandRanges(ranges: any[]): Date[] {
    let dates: Date[] = [];

    ranges.forEach((r) => {
      let start = new Date(r.checkInDate);
      let end = new Date(r.checkOutDate);

      let dt = new Date(start);
      while (dt <= end) {
        dates.push(new Date(dt));
        dt.setDate(dt.getDate() + 1);
      }
    });

    return dates;
  }

  isBooked = (date: Date): boolean => {
    return this.bookedDates.some(
      (d) => d.toDateString() === date.toDateString()
    );
  };
}
