using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public interface IRoomRepository
    {
        Task<int> CreateAsync(Room room);
        Task<IEnumerable<Room>> GetByPropertyAsync(int idPropiedad);
        Task<bool> DeleteAsync(int id);
        Task<bool> UpdateEstadoAsync(int id, string estadoActual);
    }
}
