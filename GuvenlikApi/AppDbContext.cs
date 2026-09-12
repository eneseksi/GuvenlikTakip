using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Personel> Personeller { get; set; }
    public DbSet<Nokta> Noktalar { get; set; }
    public DbSet<Vardiya> Vardiyalar { get; set; }
    public DbSet<Gorev> Gorevler { get; set; }
    public DbSet<Kullanici> Kullanicilar { get; set; }
}