namespace GuestHouseBookingApplication_Server.DTOs
{
    public class BedListDto
    {
        public int BedId { get; set; }
        public string ?BedNo { get; set; }
        public string ?BedName { get; set; }
        public string? BedDescription { get; set; }

        public string ?RoomName { get; set; }
        public string ?RoomNo { get; set; }

        public string ?GuestHouseName { get; set; }
    }

}
