using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public interface IGuestRepository
    {
        Task<int> CreateAsync(Guest guest);
        Task<IEnumerable<Guest>> GetAllAsync();
    }
}
