export interface AdminDashboardStats {
  totalUsers: number;
  totalGuestHouses: number;
  totalRooms: number;
  totalBeds: number;

  pendingBookings: number;
  approvedBookings: number;
  cancelledBookings: number;

  todayBookings: number;
  upcomingCheckins: number;
}

export interface MonthlyBooking {
  month: number;
  count: number;
}

export interface RoomOccupancy {
  roomName: string;
  totalBeds: number;
  occupiedBeds: number;
}

export interface GuestHousePerformance {
  guestHouseId: number;
  guestHouseName: string; // <-- FIXED
  totalRooms: number;
  totalBeds: number;
  approvedBookings: number;
}

export interface TimelineEvent {
  time: string; // <-- 🟢 returned by backend
  bookingId: number; // <-- 🟢 returned by backend
  status: string; // <-- 🟢 returned by backend
  user: string; // <-- 🟢 returned by backend ("John Doe")
}
