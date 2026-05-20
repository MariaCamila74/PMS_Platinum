using Microsoft.AspNetCore.Mvc;
using PMS.Api.Models;
using PMS.Api.Repositories;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("propiedades")]
    public class PropertiesController : ControllerBase
    {
        private readonly IPropertyRepository _propertyRepository;

        public PropertiesController(IPropertyRepository propertyRepository)
        {
            _propertyRepository = propertyRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var properties = await _propertyRepository.GetAllAsync();
            return Ok(properties);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var property = await _propertyRepository.GetByIdAsync(id);
            if (property == null) return NotFound();
            return Ok(property);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Property property)
        {
            if (property == null) return BadRequest();
            var id = await _propertyRepository.CreateAsync(property);
            property.IdPropiedad = id;
            return CreatedAtAction(nameof(GetById), new { id }, property);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _propertyRepository.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] Property property)
        {
            if (property == null || property.IdPropiedad != id)
            {
                return BadRequest();
            }

            var updated = await _propertyRepository.UpdateAsync(property);
            if (!updated) return NotFound();

            return NoContent();
        }
    }
}
