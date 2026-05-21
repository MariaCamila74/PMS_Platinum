using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using PMS.Api.Models;
using System.Data;

namespace PMS.Api.Controllers
{
    [ApiController]
    [Route("huespedes")] // Ruta limpia sin "api/", igual que tu ReservationController
    public class HuespedController : ControllerBase
    {
        private readonly string _connectionString;

        public HuespedController(IConfiguration configuration)
        {
            // Toma la misma cadena de conexión que usa el resto de tu sistema
            _connectionString = configuration.GetConnectionString("DefaultConnection") 
                ?? throw new ArgumentNullException(nameof(configuration));
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Huesped huesped)
        {
            if (string.IsNullOrEmpty(huesped.NombreCompleto) || string.IsNullOrEmpty(huesped.DocumentoIdentidad))
            {
                return BadRequest("El nombre completo y el documento de identidad son obligatorios.");
            }

            try
            {
                using var conn = new SqlConnection(_connectionString);
                
                // Query directo para insertar en SQL Server y recuperar el ID generado al instante
                using var cmd = new SqlCommand(
                    @"INSERT INTO Huespedes (NombreCompleto, DocumentoIdentidad, Telefono, Email, Pais, Idioma) 
                      OUTPUT INSERTED.IdHuesped 
                      VALUES (@Nombre, @Doc, @Tel, @Email, @Pais, @Idioma)", conn);

                cmd.Parameters.AddWithValue("@Nombre", huesped.NombreCompleto);
                cmd.Parameters.AddWithValue("@Doc", huesped.DocumentoIdentidad);
                cmd.Parameters.AddWithValue("@Tel", (object?)huesped.Telefono ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@Email", (object?)huesped.Email ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@Pais", (object?)huesped.Pais ?? "Colombia");
                cmd.Parameters.AddWithValue("@Idioma", (object?)huesped.Idioma ?? "Español");

                if (conn.State != ConnectionState.Open) 
                    await conn.OpenAsync();
                
                // Ejecuta y guarda el ID asignado por SQL Server
                var id = (int)await cmd.ExecuteScalarAsync();
                huesped.IdHuesped = id;

                return Ok(huesped);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error interno al guardar el huésped: {ex.Message}");
            }
        }
    }
}