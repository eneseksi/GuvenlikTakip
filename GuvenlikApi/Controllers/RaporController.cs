using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class RaporController : ControllerBase
{
    private readonly AppDbContext _db;

    public RaporController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet("nokta-vardiya")]
    public async Task<IActionResult> NoktayaGoreVardiya()
    {
        var sonuc = await _db.Vardiyalar
            .Include(v => v.Nokta)
            .GroupBy(v => v.Nokta!.Ad)
            .Select(g => new
            {
                NoktaAdi = g.Key,
                VardiyaSayisi = g.Count()
            })
            .ToListAsync();

        return Ok(sonuc);
    }
    [HttpGet("personel-vardiya")]
    public async Task<IActionResult> PersoneleGoreVardiya()
    {
        var sonuc = await _db.Vardiyalar
        .Include(v => v.Personel)
            .GroupBy(v => v.Personel!.Ad)
            .Select(g => new
            {
                PersonelAdi = g.Key,
                VardiyaSayisi = g.Count()
            })
            .ToListAsync();

        return Ok(sonuc);
    }
    [HttpGet("gorev-durumu")]
public async Task<IActionResult> GorevDurumu()
{
    var sonuc = await _db.Gorevler
        .GroupBy(g => g.Tamamlandi)
        .Select(g => new
        {
            Durum = g.Key,
            Sayi = g.Count()
        })
        .ToListAsync();

    return Ok(sonuc);
}
    
}