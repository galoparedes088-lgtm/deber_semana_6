using Microsoft.AspNetCore.Mvc;

namespace AuthBackendApi.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (request.Username == "admin" && request.Password == "admin123")
            {
                return Ok(new { success = true, username = request.Username, message = "Bienvenido al sistema" });
            }
            return Unauthorized(new { success = false, message = "Usuario o contraseña incorrectos" });
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
