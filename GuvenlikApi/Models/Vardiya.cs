public class Vardiya
{
    public int Id { get; set; }
    public DateTime BaslangicZamani { get; set; }
    public DateTime BitisZamani { get; set; }

    public int PersonelId { get; set; }
    public Personel? Personel { get; set; }

    public int NoktaId { get; set; }
    public Nokta? Nokta { get; set; }
}