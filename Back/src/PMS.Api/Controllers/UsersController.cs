using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("usuarios")]
    public class UsersController : ControllerBase
    {
        private readonly IUserRepository _userRepository;

        public UsersController(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var users = await _userRepository.GetAllAsync();

            var result = users.Select(u => new
            {
                id = u.IdUsuario,
                name = u.Nombre,
                email = u.Email,
                role = u.Rol,
                permissions = u.Permissions,
                activo = u.Activo,
                createdAt = u.FechaCreacion
            });

            return Ok(result);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            if (user == null) return NotFound();

            return Ok(new
            {
                id = user.IdUsuario,
                name = user.Nombre,
                email = user.Email,
                role = user.Rol,
                permissions = user.Permissions,
                activo = user.Activo,
                createdAt = user.FechaCreacion
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] User user)
        {
            if (user == null) return BadRequest();

            var id = await _userRepository.CreateAsync(user);
            user.IdUsuario = id;

            return CreatedAtAction(nameof(GetById), new { id }, new
            {
                id = user.IdUsuario,
                name = user.Nombre,
                email = user.Email,
                role = user.Rol,
                permissions = user.Permissions,
                activo = user.Activo,
                createdAt = user.FechaCreacion
            });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] User user)
        {
            if (user == null || user.IdUsuario != id) return BadRequest();

            var updated = await _userRepository.UpdateAsync(user);
            if (!updated) return NotFound();

            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _userRepository.DeleteAsync(id);
            if (!deleted) return NotFound();

            return NoContent();
        }
    }
}
