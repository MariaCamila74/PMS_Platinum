using PMS.Api.Models;

namespace PMS.Api.Repositories
{
    public interface IPropertyRepository
    {
        Task<int> CreateAsync(Property property);
        Task<IEnumerable<Property>> GetAllAsync();
        Task<Property?> GetByIdAsync(int id);
        Task<bool> UpdateAsync(Property property);
        Task<bool> DeleteAsync(int id);
    }
}
