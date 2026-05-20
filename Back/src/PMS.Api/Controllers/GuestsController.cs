using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("huespedes")]
    public class GuestsController : ControllerBase
    {
        private readonly IGuestRepository _guestRepository;

        public GuestsController(IGuestRepository guestRepository)
        {
            _guestRepository = guestRepository;
        }

        [HttpPost]
        public async Task<IActionResult> CreateGuest([FromBody] Guest guest)
        {
            if (guest == null) return BadRequest();
            var id = await _guestRepository.CreateAsync(guest);
            guest.Id = id;
            return CreatedAtAction(nameof(GetGuests), new { id }, guest);
        }

        [HttpGet]
        public async Task<IActionResult> GetGuests()
        {
            var guests = await _guestRepository.GetAllAsync();
            return Ok(guests);
        }
    }
}
