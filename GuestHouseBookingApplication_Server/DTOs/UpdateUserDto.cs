namespace GuestHouseBookingApplication_Server.DTOs
{
    public class UpdateUserDto
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? EmailId { get; set; }
        public string? Username { get; set; }
        public long MobileNo { get; set; }
        public string? Role { get; set; }
    }
}
