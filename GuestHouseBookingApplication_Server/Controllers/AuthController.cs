using GuestHouseBookingApplication_Server.Data;
using GuestHouseBookingApplication_Server.DTOs;
using GuestHouseBookingApplication_Server.Repositories;
using GuestHouseBookingApplication_Server.Security;
using GuestHouseBookingApplication_Server.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GuestHouseBookingApplication_Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private static readonly Dictionary<string, string> _otpStore = new();
        private readonly IUnitOfWork _uow;
        private readonly IJwtTokenService _jwt;
        private readonly IEmailService _email;
        private readonly AppDbContext _context;

        public AuthController(
            IUnitOfWork uow,
            IJwtTokenService jwt,
            IEmailService email,
            AppDbContext context
        )
        {
            _uow = uow;
            _jwt = jwt;
            _email = email;
            _context = context;
        }

        //------------------------------------------------------------------
        //---------------------- New User Creation ----------------------
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var existing = await _uow.Users.FindAsync(u => u.Username == dto.Username);
            if (existing.Any())
                return BadRequest("Username already exists");

            var (hash, salt) = PasswordHasher.HashPassword(dto.Password);
            var user = new GuestHouseBookingApplication_Server.Models.User
            {
                Username = dto.Username,
                PasswordHash = hash,
                PasswordSalt = salt,
                EmailId = dto.EmailId,
                ContactNumber = dto.ContactNumber,
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Role = dto.Role,
                CreatedDate = DateTime.UtcNow,
                ActiveStatus = "Active",
            };

            await _uow.Users.AddAsync(user);
            await _uow.CommitAsync();

            // send welcome email
            await _email.SendEmailAsync(
                user.EmailId,
                "Welcome to Guest House Booking App!",
                $@"
    <h3>Welcome {user.FirstName}!</h3>
    <p>Your account has been created successfully.</p>
    <p><b>Username:</b> {user.Username}<br>
    <b>Password:</b> {dto.Password}</p>
    <p>You can now log in and start booking your stays!</p>
    <br><hr>
    <small>Guest House Booking System</small>
    "
            );

            return Ok(new { message = "Registered" });
        }

        //------------------------------------------------------------------
        //---------------------- User Login ----------------------
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var users = await _uow.Users.FindAsync(u => u.Username == dto.Username);
            var user = users.FirstOrDefault();
            if (user == null)
                return Unauthorized("Invalid credentials");

            bool ok = PasswordHasher.Verify(dto.Password, user.PasswordHash, user.PasswordSalt);
            if (!ok)
                return Unauthorized("Invalid credentials");

            var token = _jwt.GenerateToken(user);
            return Ok(new { token });
        }

        //------------------------------------------------------------------
        //---------------------- Forgot Password ----------------------
        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordDto dto)
        {
            var users = await _uow.Users.FindAsync(u => u.EmailId == dto.Email);
            var user = users.FirstOrDefault();
            if (user == null)
                return NotFound("User with this email not found.");

            var otp = new Random().Next(100000, 999999).ToString();
            _otpStore[dto.Email] = otp;

            await _email.SendEmailAsync(
                dto.Email,
                "Password Reset OTP - Guest House Booking App",
                $"<p>Your OTP for password reset is: <b>{otp}</b><br>This OTP is valid for 10 minutes.</p>"
            );

            return Ok(new { message = "OTP sent successfully to your registered email." });
        }

        //------------------------------------------------------------------
        //---------------------- Reset Password ----------------------
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordDto dto)
        {
            if (!_otpStore.ContainsKey(dto.Email) || _otpStore[dto.Email] != dto.Otp)
                return BadRequest("Invalid or expired OTP.");

            var users = await _uow.Users.FindAsync(u => u.EmailId == dto.Email);
            var user = users.FirstOrDefault();
            if (user == null)
                return NotFound("User not found.");

            var (hash, salt) = PasswordHasher.HashPassword(dto.NewPassword);
            user.PasswordHash = hash;
            user.PasswordSalt = salt;

            _uow.Users.Update(user);
            await _uow.CommitAsync();

            _otpStore.Remove(dto.Email);

            await _email.SendEmailAsync(
                dto.Email,
                "Password Reset Successful",
                $"<p>Your password has been successfully reset.</p>"
            );

            return Ok(new { message = "Password reset successfully." });
        }

        //------------------------------------------------------------------
        //---------------------- Get All Users ----------------------
        [HttpGet("all-users")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _uow.Users.GetAllAsync();
            return Ok(
                users.Select(u => new
                {
                    u.UserId,
                    u.Username,
                    u.EmailId,
                    u.Role,
                    u.FirstName,
                    u.LastName,
                    u.ContactNumber,
                    u.ActiveStatus,
                })
            );
        }

        //------------------------------------------------------------------
        [HttpPut("update-user/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateUser(int id, [FromBody] UpdateUserDto dto)
        {
            var user = await _context.Users.FirstOrDefaultAsync(x => x.UserId == id);
            if (user == null)
                return NotFound(new { message = "User not found" });

            // Track what is modified for email notification
            List<string> changedFields = new();

            if (dto.FirstName != null && dto.FirstName != user.FirstName)
            {
                changedFields.Add($"First Name: {user.FirstName} → {dto.FirstName}");
                user.FirstName = dto.FirstName;
            }

            if (dto.LastName != null && dto.LastName != user.LastName)
            {
                changedFields.Add($"Last Name: {user.LastName} → {dto.LastName}");
                user.LastName = dto.LastName;
            }

            if (dto.EmailId != null && dto.EmailId != user.EmailId)
            {
                changedFields.Add($"Email: {user.EmailId} → {dto.EmailId}");
                user.EmailId = dto.EmailId;
            }

            if (dto.Username != null && dto.Username != user.Username)
            {
                changedFields.Add($"Username: {user.Username} → {dto.Username}");
                user.Username = dto.Username;
            }

            if (dto.MobileNo != null && dto.MobileNo != user.ContactNumber)
            {
                changedFields.Add($"Mobile No: {user.ContactNumber} → {dto.MobileNo}");
                user.ContactNumber = dto.MobileNo;
            }

            if (dto.Role != null && dto.Role != user.Role)
            {
                changedFields.Add($"Role: {user.Role} → {dto.Role}");
                user.Role = dto.Role;
            }

            await _context.SaveChangesAsync();

            // -----------------------------------------
            // OPTIONAL: Email Notification to User
            // -----------------------------------------
            if (changedFields.Count > 0)
            {
                string body = "<h3>Your profile has been updated by Admin</h3><ul>";

                foreach (var change in changedFields)
                {
                    body += $"<li>{change}</li>";
                }

                body += "</ul><br><small>Guest House Booking System</small>";

                await _email.SendEmailAsync(user.EmailId!, "Your Profile Was Updated", body);
            }

            return Ok(new { message = "User updated successfully" });
        }
    }
}
