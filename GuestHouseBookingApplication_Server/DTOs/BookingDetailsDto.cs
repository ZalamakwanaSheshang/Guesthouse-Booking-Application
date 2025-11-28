namespace GuestHouseBookingApplication_Server.DTOs
{
    public class BookingDetailsDto
    {
        public int BookingId { get; set; }
        public string BookingStatus { get; set; } = "Pending";
        public DateTime CheckInDate { get; set; }
        public DateTime CheckOutDate { get; set; }

        // User Details
        public string? UserFirstName { get; set; }
        public string? UserLastName { get; set; }
        public string? UserEmail { get; set; }

        // Guest House → Room → Bed
        public string? GuestHouseName { get; set; }
        public string? RoomName { get; set; }
        public string? BedName { get; set; }
    }
}
