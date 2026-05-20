using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public class GuestRepository : IGuestRepository
    {
        private readonly DapperContext _context;

        public GuestRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(Guest guest)
        {
            var sql = @"
                INSERT INTO Huespedes (NombreCompleto, DocumentoIdentidad, Telefono, Email, Pais, Idioma)
                VALUES (@Nombre, @DocumentoIdentidad, @Telefono, @Email, @Pais, @Idioma);
                SELECT CAST(SCOPE_IDENTITY() AS int);";

            using var connection = _context.CreateConnection();
            return await connection.QuerySingleAsync<int>(sql, guest);
        }

        public async Task<IEnumerable<Guest>> GetAllAsync()
        {
            var sql = @"SELECT IdHuesped as Id, NombreCompleto as Nombre, DocumentoIdentidad, Telefono, Email, Pais, Idioma FROM Huespedes ORDER BY NombreCompleto";
            using var connection = _context.CreateConnection();
            return await connection.QueryAsync<Guest>(sql);
        }
    }
}
