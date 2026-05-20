using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public interface IReservationRepository
    {
        Task<int> CreateAsync(Reservation reservation);
        Task<bool> UpdateAsync(Reservation reservation);
        Task<IEnumerable<Reservation>> GetAllAsync();
    }
}
