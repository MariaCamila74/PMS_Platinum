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

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _repo.GetAllAsync();
            return Ok(list);
        }
    }
}
