using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("reservas")]
    public class ReservationsController : ControllerBase
    {
        private readonly IReservationRepository _repo;
        public ReservationsController(IReservationRepository repo)
        {
            _repo = repo;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Reservation reservation)
        {
            reservation.FechaRegistro = DateTime.UtcNow;
            var id = await _repo.CreateAsync(reservation);
            reservation.Id = id;
            return CreatedAtAction(nameof(GetAll), new { id }, reservation);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Reservation reservation)
        {
            if (reservation == null)
            {
                return BadRequest();
            }

            if (reservation.Id == 0)
            {
                reservation.Id = id;
                reservation.IdReserva = id;
            }
            else if (reservation.Id != id)
            {
                return BadRequest();
            }

            var updated = await _repo.UpdateAsync(reservation);
            if (!updated) return NotFound();
            return NoContent();
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _repo.GetAllAsync();
            return Ok(list);
        }
    }
}
