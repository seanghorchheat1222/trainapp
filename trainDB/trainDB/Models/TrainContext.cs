using Microsoft.EntityFrameworkCore;

namespace trainDB.Models
{
    public class TrainContext : DbContext
    {
        public DbSet<Passenger> Passengers { get; set; } // name table  //DbSet<Passenger> find Passengers in db

        public TrainContext(DbContextOptions options): base(options) { }
    }
}
