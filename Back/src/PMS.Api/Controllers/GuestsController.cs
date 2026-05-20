using Microsoft.AspNetCore.Mvc;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("huespedes")]
    public class GuestsController : ControllerBase
    {
        [HttpPost]
        public IActionResult CreateGuest([FromBody] object payload)
        {
            // Implementar persistencia
            return Created("/huespedes/1", payload);
        }

        [HttpGet]
        public IActionResult GetGuests()
        {
            // Implementar lectura desde BD
            return Ok(new[] { new { Id = 1, Nombre = "Juan Pérez", Email = "juan@perez.com" } });
        }
    }
}
