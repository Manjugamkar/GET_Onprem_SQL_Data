using Microsoft.EntityFrameworkCore;

namespace ZayoFieldChangeAPI.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Account_Contact_Role__c> Account_Contact_Role__c { get; set; }
    }
}
