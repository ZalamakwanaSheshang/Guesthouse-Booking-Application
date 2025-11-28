namespace GuestHouseBookingApplication_Server.DTOs
{
    public class UpdateProfileDto
    {
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        public string EmailId { get; set; } = null!;
        public long? ContactNumber { get; set; }
    }
}
