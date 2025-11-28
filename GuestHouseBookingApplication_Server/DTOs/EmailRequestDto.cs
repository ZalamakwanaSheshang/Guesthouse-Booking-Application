namespace GuestHouseBookingApplication_Server.DTOs
{
    public class EmailRequestDto
    {
        public string ToEmail { get; set; } = null!;
        public string Subject { get; set; } = null!;
        public string Body { get; set; } = null!;
    }
}
