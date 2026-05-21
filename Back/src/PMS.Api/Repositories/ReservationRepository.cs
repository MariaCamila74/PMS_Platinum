using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public class ReservationRepository : IReservationRepository
    {
        private readonly DapperContext _context;

        public ReservationRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Reservation>> GetAllAsync()
        {
            var sql = @"
            SELECT *
            FROM Reservas
            ORDER BY IdReserva DESC";

            using var connection = _context.CreateConnection();

            return await connection.QueryAsync<Reservation>(sql);
        }

        public async Task<Reservation?> GetByIdAsync(int id)
        {
            var sql = @"
            SELECT *
            FROM Reservas
            WHERE IdReserva=@IdReserva";

            using var connection = _context.CreateConnection();

            return await connection.QuerySingleOrDefaultAsync<Reservation>(
                sql,
                new { IdReserva = id }
            );
        }

        public async Task<int> CreateAsync(Reservation reservation)
        {
            var sql = @"
            INSERT INTO Reservas
            (
                IdHuesped,
                IdHabitacion,
                CheckIn,
                CheckOut,
                NumeroReserva,
                Notas,
                Estado
            )
            VALUES
            (
                @IdHuesped,
                @IdHabitacion,
                @CheckIn,
                @CheckOut,
                @NumeroReserva,
                @Notas,
                @Estado
            );

            SELECT CAST(SCOPE_IDENTITY() as int)";

            using var connection = _context.CreateConnection();

            return await connection.QuerySingleAsync<int>(
                sql,
                reservation
            );
        }

        public async Task<bool> UpdateAsync(Reservation reservation)
        {
            var sql = @"
            UPDATE Reservas
            SET
                IdHuesped=@IdHuesped,
                IdHabitacion=@IdHabitacion,
                CheckIn=@CheckIn,
                CheckOut=@CheckOut,
                NumeroReserva=@NumeroReserva,
                Notas=@Notas,
                Estado=@Estado
            WHERE IdReserva=@IdReserva";

            using var connection = _context.CreateConnection();

            var rows = await connection.ExecuteAsync(
                sql,
                reservation
            );

            return rows > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var sql = @"
            DELETE FROM Reservas
            WHERE IdReserva=@IdReserva";

            using var connection = _context.CreateConnection();

            var rows = await connection.ExecuteAsync(
                sql,
                new { IdReserva=id }
            );

            return rows > 0;
        }
    }
}