using Dapper;
using PMS.Api.Data;
using PMS.Api.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace PMS.Api.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly DapperContext _context;

        public UserRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<int> CreateAsync(User user)
        {
            const string sql = @"
                INSERT INTO Usuarios (Nombre, Email, Password, Rol, Permisos, Activo)
                VALUES (@Nombre, @Email, @Password, @Rol, @Permisos, @Activo);
                SELECT CAST(SCOPE_IDENTITY() AS int);";

            using var connection = _context.CreateConnection();
            return await connection.QuerySingleAsync<int>(sql, user);
        }

        public async Task<IEnumerable<User>> GetAllAsync()
        {
            const string sql = @"SELECT IdUsuario, Nombre, Email, Password, Rol, Permisos, Activo, FechaCreacion FROM Usuarios ORDER BY IdUsuario DESC";
            using var connection = _context.CreateConnection();
            return await connection.QueryAsync<User>(sql);
        }

        public async Task<User?> GetByIdAsync(int id)
        {
            const string sql = @"SELECT IdUsuario, Nombre, Email, Password, Rol, Permisos, Activo, FechaCreacion FROM Usuarios WHERE IdUsuario = @IdUsuario";
            using var connection = _context.CreateConnection();
            return await connection.QuerySingleOrDefaultAsync<User>(sql, new { IdUsuario = id });
        }

        public async Task<bool> UpdateAsync(User user)
        {
            const string sql = @"
                UPDATE Usuarios
                SET Nombre = @Nombre,
                    Email = @Email,
                    Password = @Password,
                    Rol = @Rol,
                    Permisos = @Permisos,
                    Activo = @Activo
                WHERE IdUsuario = @IdUsuario";

            using var connection = _context.CreateConnection();
            var affected = await connection.ExecuteAsync(sql, user);
            return affected > 0;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            const string sql = @"DELETE FROM Usuarios WHERE IdUsuario = @IdUsuario";
            using var connection = _context.CreateConnection();
            var affected = await connection.ExecuteAsync(sql, new { IdUsuario = id });
            return affected > 0;
        }
    }
}
