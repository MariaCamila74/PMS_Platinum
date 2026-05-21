using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using PMS.Api.Models;
using System.Data;

namespace PMS.Api.Controllers
{
    [ApiController]
    // Colocamos múltiples rutas para asegurarnos de que React la encuentre sí o sí
    [Route("facturas")]
    [Route("Facturas")]
    public class FacturasController : ControllerBase
    {
        private readonly string _connectionString;

        public FacturasController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection") 
                ?? throw new ArgumentNullException(nameof(configuration));
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Facturas factura)
        {
            // Imprime en la consola negra de Visual Studio para saber si React tocó el timbre
            Console.WriteLine($"=== API FACTURAS: Recibida petición para Reserva ID: {factura.IdReserva} ===");

            if (factura.IdReserva <= 0 || factura.IdHuesped <= 0)
            {
                return BadRequest("Error: El IdReserva o IdHuesped no son válidos (llegan en 0 o vacíos).");
            }

            try
            {
                using var conn = new SqlConnection(_connectionString);
                
                // Query explícito apuntando a tus columnas exactas de SQL Server
                using var cmd = new SqlCommand(
                    @"INSERT INTO Facturas (IdReserva, IdHuesped, FechaEmision, TotalNoches, MontoTotal, EstadoPago, MetodoPago) 
                      OUTPUT INSERTED.IdFactura 
                      VALUES (@IdReserva, @IdHuesped, @Fecha, @TotalNoches, @MontoTotal, @Estado, @Metodo)", conn);

                cmd.Parameters.AddWithValue("@IdReserva", factura.IdReserva);
                cmd.Parameters.AddWithValue("@IdHuesped", factura.IdHuesped);
                cmd.Parameters.AddWithValue("@Fecha", factura.FechaEmision != default ? factura.FechaEmision : DateTime.Now);
                cmd.Parameters.AddWithValue("@TotalNoches", factura.TotalNoches);
                cmd.Parameters.AddWithValue("@MontoTotal", factura.MontoTotal);
                cmd.Parameters.AddWithValue("@Estado", string.IsNullOrEmpty(factura.EstadoPago) ? "Pendiente" : factura.EstadoPago);
                cmd.Parameters.AddWithValue("@Metodo", string.IsNullOrEmpty(factura.MetodoPago) ? "Efectivo" : factura.MetodoPago);

                if (conn.State != ConnectionState.Open) 
                    await conn.OpenAsync();
                
                var id = (int)await cmd.ExecuteScalarAsync();
                factura.IdFactura = id;

                Console.WriteLine($"=== API FACTURAS: Insertado con éxito. ID Generado: {id} ===");
                return Ok(factura);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"=== API FACTURAS: Error crítico -> {ex.Message} ===");
                return StatusCode(500, $"Error interno en SQL Server al insertar factura: {ex.Message}");
            }
        }
    }
}