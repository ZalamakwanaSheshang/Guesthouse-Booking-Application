using GuestHouseBookingApplication_Server.Data;
using GuestHouseBookingApplication_Server.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GuestHouseBookingApplication_Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")] // Entire controller = Admin only
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        // --------------------------------------------------------------------
        // Dashboard Stats API
        [HttpGet("dashboard-stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            var dto = new AdminDashboardDto
            {
                TotalUsers = await _context.Users.CountAsync(),
                TotalGuestHouses = await _context.GuestHouses.CountAsync(),
                TotalRooms = await _context.Rooms.CountAsync(),
                TotalBeds = await _context.Beds.CountAsync(),

                PendingBookings = await _context.Bookings.CountAsync(b =>
                    b.BookingStatus == "Pending"
                ),
                ApprovedBookings = await _context.Bookings.CountAsync(b =>
                    b.BookingStatus == "Approved"
                ),
                CancelledBookings = await _context.Bookings.CountAsync(b =>
                    b.BookingStatus == "Cancelled"
                ),

                TodayBookings = await _context.Bookings.CountAsync(b =>
                    b.CreatedDate != null && b.CreatedDate.Value.Date == DateTime.UtcNow.Date
                ),

                UpcomingCheckins = await _context.Bookings.CountAsync(b =>
                    b.CheckInDate > DateTime.UtcNow
                ),
            };

            return Ok(dto);
        }

        // --------------------------------------------------------------------

        [HttpGet("monthly-bookings")]
        public async Task<IActionResult> GetMonthlyBookingTrend()
        {
            var year = DateTime.UtcNow.Year;

            var data = await _context
                .Bookings.Where(b => b.CreatedDate.HasValue && b.CreatedDate.Value.Year == year)
                .GroupBy(b => b.CreatedDate.Value.Month)
                .Select(g => new { month = g.Key, count = g.Count() })
                .ToListAsync();

            return Ok(data);
        }

        [HttpGet("room-occupancy")]
        public async Task<IActionResult> GetRoomOccupancy()
        {
            var data = await _context
                .Rooms.Select(r => new
                {
                    roomName = r.RoomName,
                    totalBeds = r.Beds.Count(),
                    occupiedBeds = r.Beds.Count(b =>
                        _context.Bookings.Any(x =>
                            x.BedId == b.BedId && x.BookingStatus == "Approved"
                        )
                    ),
                })
                .ToListAsync();

            return Ok(data);
        }

        [HttpGet("guesthouse-performance")]
        public async Task<IActionResult> GetGHPerformance()
        {
            var performance = await _context
                .GuestHouses.Select(gh => new
                {
                    guestHouseId = gh.GuestHouseId,
                    guestHouseName = gh.GuestHouseName,

                    // Count rooms in this GH
                    totalRooms = _context.Rooms.Count(r => r.GuestHouseId == gh.GuestHouseId),

                    // Count beds in this GH
                    totalBeds = _context.Beds.Count(b => b.Room.GuestHouseId == gh.GuestHouseId),

                    // Count approved bookings for ANY bed inside ANY room of this GH
                    approvedBookings = _context.Bookings.Count(bk =>
                        bk.BookingStatus == "Approved"
                        && bk.Bed.Room.GuestHouseId == gh.GuestHouseId
                    ),
                })
                .ToListAsync();

            return Ok(performance);
        }

        [HttpGet("today-activity")]
        public async Task<IActionResult> TodayActivity()
        {
            var today = DateTime.UtcNow.Date;

            var data = await _context
                .Bookings.Where(b => b.ModifiedDate.HasValue && b.ModifiedDate.Value.Date == today)
                .OrderByDescending(b => b.ModifiedDate)
                .Select(b => new
                {
                    time = b.ModifiedDate,
                    bookingId = b.BookingId,
                    status = b.BookingStatus,
                    user = b.User.FirstName + " " + b.User.LastName,
                })
                .ToListAsync();

            return Ok(data);
        }
    }
}
