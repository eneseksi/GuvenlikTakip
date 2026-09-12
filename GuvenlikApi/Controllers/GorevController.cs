using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;


[ApiController]
[Route("api/[controller]")]
[Authorize]                    // ← eklenen satır
public class GorevController : ControllerBase
{
    private readonly AppDbContext _db;

    public GorevController(AppDbContext db)
    {
        _db = db;
    }
    [HttpGet]
public async Task<IActionResult> Hepsi()
{
    var gorevler = await _db.Gorevler
        .Include(g => g.Vardiya)
            .ThenInclude(v => v!.Personel)
        .Include(g => g.Vardiya)
            .ThenInclude(v => v!.Nokta)
        .Select(g => new GorevDto
        {
            Id = g.Id,
            Aciklama = g.Aciklama,
            Tamamlandi = g.Tamamlandi,
            VardiyaId = g.VardiyaId,
            PersonelAdi = g.Vardiya!.Personel!.Ad,
            NoktaAdi = g.Vardiya!.Nokta!.Ad,
            BaslangicZamani = g.Vardiya!.BaslangicZamani
        })
        .ToListAsync();

    return Ok(gorevler);
}
    [HttpPost]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Ekle(Gorev gorev)
    {
         if (string.IsNullOrWhiteSpace(gorev.Aciklama))
        return BadRequest("Açıklama boş olamaz");

        if (gorev.VardiyaId <= 0)
        return BadRequest("Vardiya seçilmeli");


        _db.Gorevler.Add(gorev);
        await _db.SaveChangesAsync();
        return Ok(gorev);
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Guncelle(int id, Gorev yeniGorev)
    {
        if (string.IsNullOrWhiteSpace(yeniGorev.Aciklama))
        return BadRequest("Açıklama boş olamaz");

        if (yeniGorev.VardiyaId <= 0)
        return BadRequest("Vardiya seçilmeli");


        var gorev = await _db.Gorevler.FindAsync(id);
        if (gorev == null) return NotFound("Gorev bulunamadi");

        gorev.Aciklama = yeniGorev.Aciklama;
        gorev.Tamamlandi = yeniGorev.Tamamlandi;
        gorev.VardiyaId = yeniGorev.VardiyaId;


        await _db.SaveChangesAsync();
        return Ok(gorev);
    }
    [HttpGet("vardiya/{vardiyaId}")]
    public async Task<IActionResult> VardiyaninGorevleri(int vardiyaId)
    {
        var gorevler = await _db.Gorevler.Where(g => g.VardiyaId == vardiyaId)
            .Include(g => g.Vardiya)
                .ThenInclude(v => v!.Personel)
            .Include(g => g.Vardiya)
                .ThenInclude(v => v!.Nokta)
            .Select(g => new GorevDto
            {
                Id = g.Id,
                Aciklama = g.Aciklama,
                Tamamlandi = g.Tamamlandi,
                VardiyaId = g.VardiyaId,
                PersonelAdi = g.Vardiya!.Personel!.Ad,
                NoktaAdi = g.Vardiya!.Nokta!.Ad,
                BaslangicZamani = g.Vardiya!.BaslangicZamani                
            })
            .ToListAsync();

        return Ok(gorevler);
    }
    [HttpDelete("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Silme(int id)
    {
        var gorev = await _db.Gorevler.FindAsync(id);
        if (gorev == null) return NotFound("Gorev bulunamadi");
        _db.Gorevler.Remove(gorev);
        await _db.SaveChangesAsync();
        return Ok("Gorev silindi");
    }
}