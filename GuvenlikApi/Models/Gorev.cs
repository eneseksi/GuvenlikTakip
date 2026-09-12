public class Gorev
{
    public int Id { get; set; }

    public string Aciklama { get; set; }="";
    public bool Tamamlandi { get; set; }
    public int VardiyaId { get; set; }

    public Vardiya? Vardiya { get; set; }


}