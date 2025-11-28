using System.Linq.Expressions;

namespace GuestHouseBookingApplication_Server.Repositories
{
    public interface IRepository<T>
        where T : class
    {
        Task<T?> GetByIdAsync(object id);
        Task<IEnumerable<T>> GetAllAsync();
        Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate);
        Task AddAsync(T entity);
        void Update(T entity);
        void Remove(T entity);
        void SoftDelete(T entity);
        //Task GetByIdAsync(int id);
    }
}
