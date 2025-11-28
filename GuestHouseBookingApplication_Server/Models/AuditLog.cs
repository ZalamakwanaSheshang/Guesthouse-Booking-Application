namespace GuestHouseBookingApplication_Server.Models
{
    public class AuditLog
    {
        public int AuditId { get; set; }
        public string TableName { get; set; } = null!;
        public int RecordId { get; set; }
        public string OperationType { get; set; } = null!; // INSERT / UPDATE / DELETE
        public string? OldValues { get; set; }
        public string? NewValues { get; set; }
        public int? ChangedBy { get; set; }
        public DateTime ChangedOn { get; set; } = DateTime.UtcNow;
    }
}
