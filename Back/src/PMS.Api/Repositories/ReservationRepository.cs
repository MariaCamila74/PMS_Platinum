using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;
using System.Data;

namespace PMS.Api.Repositories
{
    public class ReservationRepository : IReservationRepository
    {
        private readonly DapperContext _context;
        public ReservationRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(Reservation reservation)
        {
            using var connection = _context.CreateConnection();
            connection.Open();
            using var transaction = connection.BeginTransaction();

            try
            {
                // 1. Obtener o crear el huésped
                var sqlCheckHuesped = "SELECT IdHuesped FROM Huespedes WHERE Email = @Email";
                var existingHuesped = await connection.QueryFirstOrDefaultAsync<int>(
                    sqlCheckHuesped, 
                    new { Email = reservation.Email }, 
                    transaction
                );

                int idHuesped;
                if (existingHuesped > 0)
                {
                    idHuesped = existingHuesped;
                }
                else
                {
                    var sqlInsertHuesped = @"
                        INSERT INTO Huespedes (NombreCompleto, Email, Telefono, Pais)
                        VALUES (@Cliente, @Email, @Telefono, 'Colombia');
                        SELECT CAST(SCOPE_IDENTITY() as int);";

                    idHuesped = await connection.QuerySingleAsync<int>(
                        sqlInsertHuesped,
                        new 
                        { 
                            Cliente = reservation.Cliente ?? "Sin nombre",
                            Email = reservation.Email ?? "",
                            Telefono = reservation.Telefono ?? ""
                        },
                        transaction
                    );
                }

                // 2. Obtener el IdHabitacion por el número (Habs)
                var sqlGetHabitacion = "SELECT IdHabitacion FROM Habitaciones WHERE Numero = @Numero";
                var idHabitacion = await connection.QueryFirstOrDefaultAsync<int>(
                    sqlGetHabitacion,
                    new { Numero = reservation.Habs },
                    transaction
                );

                if (idHabitacion == 0)
                {
                    throw new Exception($"Habitación {reservation.Habs} no encontrada");
                }

                // 3. Insertar la reserva
                var sqlInsertReserva = @"
                    INSERT INTO Reservas (IdHuesped, IdHabitacion, CheckIn, CheckOut, NumeroReserva, Notas, Estado)
                    VALUES (@IdHuesped, @IdHabitacion, @CheckIn, @CheckOut, @NumeroReserva, @Notas, @Estado);
                    SELECT CAST(SCOPE_IDENTITY() as int);";

                var idReserva = await connection.QuerySingleAsync<int>(
                    sqlInsertReserva,
                    new
                    {
                        IdHuesped = idHuesped,
                        IdHabitacion = idHabitacion,
                        CheckIn = reservation.CheckIn,
                        CheckOut = reservation.CheckOut,
                        NumeroReserva = $"RES-{DateTime.Now:yyyyMMddHHmmss}",
                        Notas = reservation.Notas ?? "",
                        Estado = reservation.Estado ?? "Activa"
                    },
                    transaction
                );

                transaction.Commit();
                return idReserva;
            }
            catch (Exception ex)
            {
                transaction.Rollback();
                throw new Exception($"Error al crear reserva: {ex.Message}", ex);
            }
        }

        public async Task<IEnumerable<Reservation>> GetAllAsync()
        {
            var sql = @"
                SELECT 
                    r.IdReserva as Id,
                    r.IdReserva,
                    r.IdHuesped,
                    r.IdHabitacion,
                    r.CheckIn,
                    r.CheckOut,
                    r.NumeroReserva,
                    r.Notas,
                    r.Estado,
                    h.NombreCompleto as Cliente,
                    h.Email,
                    h.Telefono,
                    hab.Numero as Habs,
                    0 as Noches,
                    0 as Adultos,
                    0 as Menores,
                    0 as PrecioNoche,
                    0 as Total,
                    GETDATE() as FechaRegistro
                FROM Reservas r
                LEFT JOIN Huespedes h ON r.IdHuesped = h.IdHuesped
                LEFT JOIN Habitaciones hab ON r.IdHabitacion = hab.IdHabitacion
                ORDER BY r.IdReserva DESC";

            using var connection = _context.CreateConnection();
            var list = await connection.QueryAsync<Reservation>(sql);
            return list;
        }
    }
}
