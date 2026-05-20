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
            var sql = @"
                INSERT INTO Propiedades (Nombre, Direccion, Pais, Moneda, Activa)
                VALUES (@Nombre, @Direccion, @Pais, @Moneda, @Activa);
                SELECT CAST(SCOPE_IDENTITY() AS int);";

            using var connection = _context.CreateConnection();
            var id = await connection.QuerySingleAsync<int>(sql, property);
            return id;
        }

        public async Task<IEnumerable<Property>> GetAllAsync()
        {
            var sql = @"SELECT IdPropiedad, Nombre, Direccion, Pais, Moneda, Activa FROM Propiedades ORDER BY IdPropiedad DESC";
            using var connection = _context.CreateConnection();
            var properties = (await connection.QueryAsync<Property>(sql)).ToList();

            if (!properties.Any())
            {
                return properties;
            }

            var propertyIds = properties.Select(p => p.IdPropiedad).ToArray();
            var sqlRooms = @"SELECT IdHabitacion, IdPropiedad, Numero, Nombre, Tipo, Capacidad, Precio, Piso, EstadoActual, Activa FROM Habitaciones WHERE IdPropiedad IN @Ids ORDER BY Numero";
            var rooms = await connection.QueryAsync<Room>(sqlRooms, new { Ids = propertyIds });

            foreach (var property in properties)
            {
                property.Habitaciones = rooms.Where(r => r.IdPropiedad == property.IdPropiedad).ToList();
            }

            return properties;
        }

        public async Task<Property?> GetByIdAsync(int id)
        {
            var sql = @"SELECT IdPropiedad, Nombre, Direccion, Pais, Moneda, Activa FROM Propiedades WHERE IdPropiedad = @IdPropiedad";
            using var connection = _context.CreateConnection();
            var property = await connection.QuerySingleOrDefaultAsync<Property>(sql, new { IdPropiedad = id });
            if (property == null) return null;

            var sqlRooms = @"SELECT IdHabitacion, IdPropiedad, Numero, Nombre, Tipo, Capacidad, Precio, Piso, EstadoActual, Activa FROM Habitaciones WHERE IdPropiedad = @IdPropiedad ORDER BY Numero";
            property.Habitaciones = await connection.QueryAsync<Room>(sqlRooms, new { IdPropiedad = id });

            return property;
        }

        public async Task<bool> UpdateAsync(Property property)
        {
            var sql = @"
                UPDATE Propiedades
                SET Nombre = @Nombre,
                    Direccion = @Direccion,
                    Pais = @Pais,
                    Moneda = @Moneda,
                    Activa = @Activa
                WHERE IdPropiedad = @IdPropiedad";

            using var connection = _context.CreateConnection();
            var affected = await connection.ExecuteAsync(sql, property);
            return affected > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            using var connection = _context.CreateConnection();
            var delRooms = @"DELETE FROM Habitaciones WHERE IdPropiedad = @IdPropiedad";
            await connection.ExecuteAsync(delRooms, new { IdPropiedad = id });

            var delProp = @"DELETE FROM Propiedades WHERE IdPropiedad = @IdPropiedad";
            var affected = await connection.ExecuteAsync(delProp, new { IdPropiedad = id });
            return affected > 0;
        }
    }
}
