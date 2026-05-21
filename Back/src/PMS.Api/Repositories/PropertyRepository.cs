using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;
using System.Data;
using System.Linq;

namespace PMS.Api.Repositories
{
    public class PropertyRepository : IPropertyRepository
    {
        private readonly DapperContext _context;

        public PropertyRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(Property property)
        {
            try
            {
                var sql = @"
                INSERT INTO Propiedades
                (
                    Nombre,
                    Direccion,
                    Pais,
                    Moneda,
                    Activa
                )
                VALUES
                (
                    @Nombre,
                    @Direccion,
                    @Pais,
                    @Moneda,
                    @Activa
                );

                SELECT CAST(SCOPE_IDENTITY() AS INT);
                ";

                using var connection = _context.CreateConnection();

                // CLAVE REPARADA: Aquí se guarda el ID generado para poder retornarlo
                var id = await connection.ExecuteScalarAsync<int>(sql, property);

                return id;
            }
            catch (Exception ex)
            {
                Console.WriteLine("ERROR SQL CREATE:");
                Console.WriteLine(ex.Message);
                throw;
            }
        }

        public async Task<IEnumerable<Property>> GetAllAsync()
        {
            try
            {
                var sql = @"SELECT
                            IdPropiedad,
                            Nombre,
                            Direccion,
                            Pais,
                            Moneda,
                            Activa
                        FROM Propiedades
                        ORDER BY IdPropiedad DESC";

                using var connection = _context.CreateConnection();

                var properties = (await connection.QueryAsync<Property>(sql)).ToList();

                if (!properties.Any())
                    return properties;

                var propertyIds = properties
                    .Select(p => p.IdPropiedad)
                    .ToArray();

                var sqlRooms = @"SELECT
                                    IdHabitacion,
                                    IdPropiedad,
                                    Numero,
                                    Nombre,
                                    Tipo,
                                    Capacidad,
                                    Precio,
                                    Piso,
                                    EstadoActual,
                                    Activa
                                  FROM Habitaciones
                                  WHERE IdPropiedad IN @Ids";

                var rooms = await connection.QueryAsync<Room>(
                    sqlRooms,
                    new { Ids = propertyIds }
                );

                foreach (var property in properties)
                {
                    property.Habitaciones = rooms
                        .Where(r => r.IdPropiedad == property.IdPropiedad)
                        .ToList();
                }

                return properties;
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                throw;
            }
        }

        public async Task<Property?> GetByIdAsync(int id)
        {
            var sql = @"SELECT *
                        FROM Propiedades
                        WHERE IdPropiedad=@IdPropiedad";

            using var connection = _context.CreateConnection();

            return await connection.QuerySingleOrDefaultAsync<Property>(
                sql,
                new { IdPropiedad = id }
            );
        }

        public async Task<bool> UpdateAsync(Property property)
        {
            var sql = @"
            UPDATE Propiedades
            SET
                Nombre=@Nombre,
                Direccion=@Direccion,
                Pais=@Pais,
                Moneda=@Moneda,
                Activa=@Activa
            WHERE IdPropiedad=@IdPropiedad";

            using var connection = _context.CreateConnection();

            var affected = await connection.ExecuteAsync(sql, property);

            return affected > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = _context.CreateConnection();

            await connection.ExecuteAsync(
                "DELETE FROM Habitaciones WHERE IdPropiedad=@IdPropiedad",
                new { IdPropiedad = id }
            );

            var affected = await connection.ExecuteAsync(
                "DELETE FROM Propiedades WHERE IdPropiedad=@IdPropiedad",
                new { IdPropiedad = id }
            );

            return affected > 0;
        }
    }
}