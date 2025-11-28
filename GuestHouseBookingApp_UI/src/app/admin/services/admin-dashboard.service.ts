import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  MonthlyBooking,
  RoomOccupancy,
  GuestHousePerformance,
  TimelineEvent,
  AdminDashboardStats,
} from '../models/dashboard.models';

@Injectable({ providedIn: 'root' })
export class AdminDashboardService {
  private api = 'https://localhost:7111/api/Admin';

  constructor(private http: HttpClient) {}

  getDashboardStats() {
    return this.http.get<AdminDashboardStats>(`${this.api}/dashboard-stats`);
  }

  getMonthlyBookings() {
    return this.http.get<MonthlyBooking[]>(`${this.api}/monthly-bookings`);
  }

  getRoomOccupancy() {
    return this.http.get<RoomOccupancy[]>(`${this.api}/room-occupancy`);
  }

  getGHPerformance() {
    return this.http.get<GuestHousePerformance[]>(
      `${this.api}/guesthouse-performance`
    );
  }

  getTodayTimeline() {
    return this.http.get<TimelineEvent[]>(`${this.api}/today-activity`);
  }
}
