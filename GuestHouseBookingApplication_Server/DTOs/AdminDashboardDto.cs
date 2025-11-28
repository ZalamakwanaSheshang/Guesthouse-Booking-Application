namespace GuestHouseBookingApplication_Server.DTOs
{
    public class AdminDashboardDto
    {
        public int TotalUsers { get; set; }
        public int TotalGuestHouses { get; set; }
        public int TotalRooms { get; set; }
        public int TotalBeds { get; set; }

        public int PendingBookings { get; set; }
        public int ApprovedBookings { get; set; }
        public int CancelledBookings { get; set; }

        public int TodayBookings { get; set; }
        public int UpcomingCheckins { get; set; }
    }
}
