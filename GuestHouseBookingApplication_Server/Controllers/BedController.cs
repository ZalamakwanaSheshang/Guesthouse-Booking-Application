using AutoMapper;
using GuestHouseBookingApplication_Server.Data;
using GuestHouseBookingApplication_Server.DTOs;
using GuestHouseBookingApplication_Server.Models;
using GuestHouseBookingApplication_Server.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GuestHouseBookingApplication_Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    //[Authorize(Roles = "Admin")]
    [Authorize]
    public class BedController : ControllerBase
    {
        private readonly IUnitOfWork _uow;
        private readonly IMapper _mapper;
        private readonly AppDbContext _context;

        public BedController(IUnitOfWork uow, IMapper mapper, AppDbContext context)
        {
            _uow = uow;
            _mapper = mapper;
            _context = context;
        }

        [HttpGet]
        [Authorize(Roles = "User,Admin")]
        public async Task<IActionResult> GetAll()
        {
            //var beds = await _uow.Beds.GetAllAsync();
            //var result = _mapper.Map<IEnumerable<BedDto>>(beds);
            //return Ok(result);

            var beds = await _context
                .Beds.Include(b => b.Room)
                .ThenInclude(r => r.GuestHouse)
                .Select(b => new BedListDto
                {
                    BedId = b.BedId,
                    BedNo = b.BedNo,
                    BedName = b.BedName,
                    BedDescription = b.BedDescription,

                    RoomName = b.Room.RoomName,
                    RoomNo = b.Room.RoomNo,

                    GuestHouseName = b.Room.GuestHouse.GuestHouseName,
                })
                .ToListAsync();

            return Ok(beds);
        }

        [HttpGet("byRoom/{roomId}")]
        [Authorize(Roles = "User,Admin")]
        public async Task<IActionResult> GetByRoom(int roomId)
        {
            //var beds = await _uow.Beds.FindAsync(b => b.RoomId == roomId);
            //var result = _mapper.Map<IEnumerable<BedDto>>(beds);
            //return Ok(result);

            var beds = await _context
                .Beds.Where(b => b.RoomId == roomId)
                .Include(b => b.Room)
                .ThenInclude(r => r.GuestHouse)
                .Select(b => new BedListDto
                {
                    BedId = b.BedId,
                    BedNo = b.BedNo,
                    BedName = b.BedName,
                    BedDescription = b.BedDescription,

                    RoomName = b.Room.RoomName,
                    RoomNo = b.Room.RoomNo,

                    GuestHouseName = b.Room.GuestHouse.GuestHouseName,
                })
                .ToListAsync();

            return Ok(beds);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "User,Admin")]
        public async Task<IActionResult> GetById(int id)
        {
            var entity = await _uow.Beds.GetByIdAsync(id);
            if (entity == null)
                return NotFound($"Bed with ID {id} not found.");

            var dto = _mapper.Map<BedDto>(entity);
            return Ok(dto);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create(BedDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var entity = _mapper.Map<Bed>(dto);
            await _uow.Beds.AddAsync(entity);
            await _uow.CommitAsync();

            var result = _mapper.Map<BedDto>(entity);
            return Ok(new { message = "Room created successfully", data = result });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, BedDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existing = await _uow.Beds.GetByIdAsync(id);
            if (existing == null)
                return NotFound($"Bed with ID {id} not found.");

            _mapper.Map(dto, existing);
            _uow.Beds.Update(existing);
            await _uow.CommitAsync();

            var result = _mapper.Map<BedDto>(existing);
            return Ok(new { message = "Room updated successfully", data = result });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var entity = await _uow.Beds.GetByIdAsync(id);
            if (entity == null)
                return NotFound($"Bed with ID {id} not found.");

            _uow.Beds.SoftDelete(entity);
            await _uow.CommitAsync();
            return Ok(new { message = "Room deleted successfully" });
        }

        [HttpGet("availability/{roomId}/{checkIn}/{checkOut}")]
        [Authorize(Roles = "User,Admin")]
        public async Task<IActionResult> CheckAvailability(
            int roomId,
            DateTime checkIn,
            DateTime checkOut
        )
        {
            var bookedBedIds = await _context
                .Bookings.Where(b =>
                    b.Bed.RoomId == roomId
                    && ((checkIn <= b.CheckOutDate && checkOut >= b.CheckInDate))
                    && b.BookingStatus != "Rejected"
                )
                .Select(b => b.BedId)
                .ToListAsync();

            return Ok(bookedBedIds);
        }
    }
}
