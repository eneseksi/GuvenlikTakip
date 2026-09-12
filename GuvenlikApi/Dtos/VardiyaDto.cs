public class VardiyaDto
{
    public int Id { get; set; }
    public DateTime BaslangicZamani { get; set; }
    public DateTime BitisZamani { get; set; }
    public int PersonelId { get; set; }
    public string PersonelAdi { get; set; } = "";
    public int NoktaId { get; set; }
    public string NoktaAdi { get; set; } = "";
}