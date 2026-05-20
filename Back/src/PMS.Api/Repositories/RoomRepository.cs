using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;
using System.Data;

namespace PMS.Api.Repositories
{
    public class RoomRepository : IRoomRepository
    {
        private readonly DapperContext _context;

        public RoomRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(Room room)
        {
            var sql = @"
                INSERT INTO Habitaciones (IdPropiedad, Numero, Nombre, Tipo, Capacidad, Precio, Piso, EstadoActual, Activa)
                VALUES (@IdPropiedad, @Numero, @Nombre, @Tipo, @Capacidad, @Precio, @Piso, @EstadoActual, @Activa);
                SELECT CAST(SCOPE_IDENTITY() AS int);";

            using var connection = _context.CreateConnection();
            return await connection.QuerySingleAsync<int>(sql, room);
        }

        public async Task<IEnumerable<Room>> GetByPropertyAsync(int idPropiedad)
        {
            var sql = @"SELECT IdHabitacion, IdPropiedad, Numero, Nombre, Tipo, Capacidad, Precio, Piso, EstadoActual, Activa FROM Habitaciones WHERE IdPropiedad = @IdPropiedad ORDER BY Numero";
            using var connection = _context.CreateConnection();
            return await connection.QueryAsync<Room>(sql, new { IdPropiedad = idPropiedad });
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var sql = @"DELETE FROM Habitaciones WHERE IdHabitacion = @IdHabitacion";
            using var connection = _context.CreateConnection();
            var affected = await connection.ExecuteAsync(sql, new { IdHabitacion = id });
            return affected > 0;
        }

        public async Task<bool> UpdateEstadoAsync(int id, string estadoActual)
        {
            var sql = @"UPDATE Habitaciones SET EstadoActual = @EstadoActual WHERE IdHabitacion = @IdHabitacion";
            using var connection = _context.CreateConnection();
            var affected = await connection.ExecuteAsync(sql, new { IdHabitacion = id, EstadoActual = estadoActual });
            return affected > 0;
        }
    }
}
