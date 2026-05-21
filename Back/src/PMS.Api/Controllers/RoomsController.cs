using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("habitaciones")]
    public class RoomsController : ControllerBase
    {
        private readonly IRoomRepository _repository;

        public RoomsController(
            IRoomRepository repository)
        {
            _repository=repository;
        }

        [HttpGet]
        public async Task<IActionResult>
        GetByProperty(
        int idPropiedad)
        {
            var rooms=
            await _repository
            .GetByPropertyAsync(
            idPropiedad);

            return Ok(rooms);
        }


        [HttpPost]
        public async Task<IActionResult>
        Create(
        [FromBody]
        Room room)
        {
            if(room==null)
                return BadRequest();

            var id=
            await _repository
            .CreateAsync(room);

            room.IdHabitacion=id;

            return Ok(room);
        }
    }
}