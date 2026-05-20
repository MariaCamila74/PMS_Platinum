using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("habitaciones")]
    public class RoomsController : ControllerBase
    {
        private readonly IRoomRepository _roomRepository;

        public RoomsController(IRoomRepository roomRepository)
        {
            _roomRepository = roomRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetByProperty([FromQuery] int idPropiedad)
        {
            if (idPropiedad <= 0) return BadRequest("idPropiedad es requerido");
            var rooms = await _roomRepository.GetByPropertyAsync(idPropiedad);
            return Ok(rooms);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Room room)
        {
            if (room == null) return BadRequest();
            var id = await _roomRepository.CreateAsync(room);
            room.IdHabitacion = id;
            return CreatedAtAction(nameof(GetByProperty), new { idPropiedad = room.IdPropiedad }, room);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _roomRepository.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpPatch("{id:int}/estado")]
        public async Task<IActionResult> UpdateEstado(int id, [FromBody] Room room)
        {
            if (room == null || string.IsNullOrWhiteSpace(room.EstadoActual))
            {
                return BadRequest();
            }

            var updated = await _roomRepository.UpdateEstadoAsync(id, room.EstadoActual);
            if (!updated) return NotFound();
            return NoContent();
        }
    }
}
