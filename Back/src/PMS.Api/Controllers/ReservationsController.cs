using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("reservas")]
    public class ReservationController
        : ControllerBase
    {
        private readonly IReservationRepository _repo;

        public ReservationController(
            IReservationRepository repo
        )
        {
            _repo=repo;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var data=
            await _repo.GetAllAsync();

            return Ok(data);
        }

        [HttpPost]
        public async Task<IActionResult>
        Create(
            [FromBody]
            Reservation reservation
        )
        {
            if(
                reservation.IdHuesped<=0 ||
                reservation.IdHabitacion<=0
            )
            {
                return BadRequest(
                    "Datos inválidos"
                );
            }

            var id=
            await _repo.CreateAsync(
                reservation
            );

            reservation.IdReserva=id;

            return Ok(reservation);
        }
    }
}