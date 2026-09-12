using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
[Authorize]  
public class NoktaController : ControllerBase
{
    private readonly AppDbContext _db;

    public NoktaController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> Hepsi()
    {
        var noktalar = await _db.Noktalar.ToListAsync();
        return Ok(noktalar);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Tek(int id)
    {
        var nokta = await _db.Noktalar.FindAsync(id);
        if (nokta == null) return NotFound("Nokta bulunamadı");
        return Ok(nokta);
    }
    [HttpGet("aktif")]
    public async Task<IActionResult> Aktifler()
    {
        var noktalar = await _db.Noktalar.Where(x => x.Aktif).ToListAsync();
        return Ok(noktalar);
    }
    [HttpPost]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Ekle(Nokta nokta)
    {
        if (string.IsNullOrWhiteSpace(nokta.Ad))
        return BadRequest("Ad boş olamaz");

        _db.Noktalar.Add(nokta);
        await _db.SaveChangesAsync();
        return Ok(nokta);
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Guncelle(int id, Nokta yeniNokta)
    {
        if (string.IsNullOrWhiteSpace(yeniNokta.Ad))
        return BadRequest("Ad boş olamaz");

        var nokta = await _db.Noktalar.FindAsync(id);
        if (nokta == null) return NotFound("Nokta bulunamadi");

        nokta.Ad = yeniNokta.Ad;
        nokta.Adres = yeniNokta.Adres;
        nokta.Sektor = yeniNokta.Sektor;
        nokta.Aktif = yeniNokta.Aktif;

        await _db.SaveChangesAsync();
        return Ok(nokta);
    }
    [HttpDelete("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Silme(int id)
    {
        var nokta = await _db.Noktalar.FindAsync(id);
        if (nokta == null) return NotFound("Nokta bulunamadi");
        _db.Noktalar.Remove(nokta);
        await _db.SaveChangesAsync();
        return Ok("Nokta silindi");
    }

}