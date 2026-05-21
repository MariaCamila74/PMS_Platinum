using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;
using System.Data;

namespace PMS.Api.Repositories
{
    public class RoomRepository : IRoomRepository
    {
        private readonly DapperContext _context;

        public RoomRepository(
            DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(Room room)
        {
            var sql=@"
            INSERT INTO Habitaciones
            (
                IdPropiedad,
                Numero,
                Nombre,
                Tipo,
                Capacidad,
                Precio,
                Piso,
                EstadoActual,
                Activa
            )

            VALUES
            (
                @IdPropiedad,
                @Numero,
                @Nombre,
                @Tipo,
                @Capacidad,
                @Precio,
                @Piso,
                @EstadoActual,
                @Activa
            );

            SELECT CAST(
            SCOPE_IDENTITY()
            as int)";

            using var connection=
            _context.CreateConnection();

            return await connection
            .QuerySingleAsync<int>(
            sql,
            room);
        }

        public async Task<IEnumerable<Room>>
        GetByPropertyAsync(
        int idPropiedad)
        {
            var sql=@"
            SELECT *
            FROM Habitaciones
            WHERE IdPropiedad=
            @IdPropiedad";

            using var connection=
            _context.CreateConnection();

            return await connection
            .QueryAsync<Room>(
            sql,
            new
            {
                IdPropiedad=idPropiedad
            });
        }

        public async Task<Room?>
        GetByIdAsync(int id)
        {
            var sql=@"
            SELECT *
            FROM Habitaciones
            WHERE IdHabitacion=
            @Id";

            using var connection=
            _context.CreateConnection();

            return await connection
            .QuerySingleOrDefaultAsync<Room>(
                sql,
                new { Id=id }
            );
        }
    }
}