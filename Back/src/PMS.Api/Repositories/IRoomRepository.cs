using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public interface IRoomRepository
    {
        Task<int> CreateAsync(Room room);

        Task<IEnumerable<Room>> GetByPropertyAsync(int idPropiedad);

        Task<Room?> GetByIdAsync(int id);
    }
}
