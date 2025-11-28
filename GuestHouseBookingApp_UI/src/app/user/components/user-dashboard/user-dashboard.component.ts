import { Component, OnInit } from '@angular/core';
import { BookingService } from 'src/app/shared/services/booking.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
})
export class UserDashboardComponent implements OnInit {
  username = '';
  stats: any = null;
  loading = true;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') ?? 'User';

    this.bookingService.getMyStats().subscribe({
      next: (res) => {
        this.stats = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }
}
