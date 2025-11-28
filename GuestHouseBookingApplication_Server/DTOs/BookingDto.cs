namespace GuestHouseBookingApplication_Server.DTOs
{
    public class BookingDto
    {
        public int BookingId { get; set; }
        public int UserId { get; set; }
        public int BedId { get; set; }

        // Guest House → Room → Bed
        public string? GuestHouseName { get; set; }
        public string? RoomNo { get; set; }
        public string? BedNo { get; set; }

        //

        public DateTime CheckInDate { get; set; }
        public DateTime CheckOutDate { get; set; }

        public string BookingStatus { get; set; } = "Pending";
        public string? BookingReason { get; set; }

        public string? AdminRemarks { get; set; }
        public string ActiveStatus { get; set; } = "Active";
    }
}
