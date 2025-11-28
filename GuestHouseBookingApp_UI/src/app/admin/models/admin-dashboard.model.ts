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
