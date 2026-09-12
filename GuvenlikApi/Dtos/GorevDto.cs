public class GorevDto
{

    public int Id { get; set; }
    public string Aciklama { get; set; } ="";
    public bool Tamamlandi { get; set; } 
    public int VardiyaId { get; set; }
    public string PersonelAdi { get; set; } = "";
    public string NoktaAdi { get; set; } = "";
    public DateTime BaslangicZamani { get; set; }
}   