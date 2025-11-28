using GuestHouseBookingApplication_Server.DTOs;
using GuestHouseBookingApplication_Server.Repositories;
using GuestHouseBookingApplication_Server.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GuestHouseBookingApplication_Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class UserController : ControllerBase
    {
        private readonly IUnitOfWork _uow;

        public UserController(IUnitOfWork uow)
        {
            _uow = uow;
        }

        private int? GetCurrentUserId()
        {
            var claim = User.FindFirst("userId")?.Value;
            if (claim == null) return null;
            return int.TryParse(claim, out var id) ? id : (int?)null;
        }

        // GET api/User/profile
        [HttpGet("profile")]
        public async Task<IActionResult> GetProfile()
        {
            var userId = GetCurrentUserId();
            if (userId == null) return Unauthorized();

            var user = await _uow.Users.GetByIdAsync(userId.Value);
            if (user == null) return NotFound();

            var dto = new UserProfileDto
            {
                UserId = user.UserId,
                Username = user.Username,
                EmailId = user.EmailId,
                ContactNumber = user.ContactNumber,
                FirstName = user.FirstName,
                LastName = user.LastName
            };

            return Ok(dto);
        }

        // PUT api/User/profile
        [HttpPut("profile")]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDto dto)
        {
            var userId = GetCurrentUserId();
            if (userId == null) return Unauthorized();

            var user = await _uow.Users.GetByIdAsync(userId.Value);
            if (user == null) return NotFound();

            user.FirstName = dto.FirstName;
            user.LastName = dto.LastName;
            user.EmailId = dto.EmailId;
            user.ContactNumber = dto.ContactNumber;

            user.ModifiedBy = userId;
            user.ModifiedDate = DateTime.UtcNow;

            _uow.Users.Update(user);
            await _uow.CommitAsync();

            return Ok(new { message = "Profile updated successfully." });
        }

        // PUT api/User/change-password
        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordDto dto)
        {
            var userId = GetCurrentUserId();
            if (userId == null) return Unauthorized();

            var user = await _uow.Users.GetByIdAsync(userId.Value);
            if (user == null) return NotFound();

            // Verify old password
            bool valid = PasswordHasher.Verify(dto.OldPassword, user.PasswordHash, user.PasswordSalt);
            if (!valid)
                return BadRequest("Old password is incorrect.");

            // Generate new hashed password
            var (newHash, newSalt) = PasswordHasher.HashPassword(dto.NewPassword);

            user.PasswordHash = newHash;
            user.PasswordSalt = newSalt;
            user.ModifiedBy = userId;
            user.ModifiedDate = DateTime.UtcNow;

            _uow.Users.Update(user);
            await _uow.CommitAsync();

            return Ok(new { message = "Password changed successfully." });
        }
    }
}
