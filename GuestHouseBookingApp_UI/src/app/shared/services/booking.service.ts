import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  constructor(private api: ApiService) {}

  createBooking(payload: any) {
    return this.api.post(`Booking`, payload);
  }

  checkBedAvailability(roomId: number, checkIn: string, checkOut: string) {
    return this.api.get<number[]>(
      `Bed/availability/${roomId}/${checkIn}/${checkOut}`
    );
  }

  getMyBookings() {
    return this.api.get<any[]>(`Booking/my`);
  }

  cancelBooking(bookingId: number) {
    return this.api.delete(`Booking/${bookingId}`);
  }

  getMyStats() {
    return this.api.get<any>('Booking/my/stats');
  }

  getBedCalendar(bedId: number) {
    return this.api.get<any[]>(`Booking/calendar/${bedId}`);
    // return this.api.get<any[]>(`Bed/calendar/${bedId}`);
  }
}
