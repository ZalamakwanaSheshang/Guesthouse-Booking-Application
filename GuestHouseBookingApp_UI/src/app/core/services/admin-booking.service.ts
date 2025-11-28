import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { Observable } from 'rxjs';
import { AdminDashboardStats } from 'src/app/admin/models/admin-dashboard.model';

@Injectable({ providedIn: 'root' })
export class AdminBookingService {
  constructor(private api: ApiService) {}

  getAllBookings(): Observable<any[]> {
    return this.api.get<any[]>('Booking');
  }

  reviewBooking(
    id: number,
    data: { bookingStatus: string; adminRemarks?: string }
  ) {
    return this.api.put(`Booking/${id}/review`, data);
  }

  // optional: fetch stats
  getBookingStats(): Observable<any> {
    return this.api.get('Booking/stats'); // implement server-side if desired
  }

  getDashboardStats() {
    return this.api.get<AdminDashboardStats>('Admin/dashboard-stats');
  }

  getMonthlyTrend() {
    return this.api.get('Admin/monthly-bookings');
  }
  getRoomOccupancy() {
    return this.api.get('Admin/room-occupancy');
  }
  getGHPerformance() {
    return this.api.get('Admin/guesthouse-performance');
  }
  getTodayActivity() {
    return this.api.get('Admin/today-activity');
  }
}
