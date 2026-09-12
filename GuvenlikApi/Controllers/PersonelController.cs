using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
[Authorize]  
public class PersonelController : ControllerBase
{
    private readonly AppDbContext _db;

    public PersonelController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> Hepsi()
    {
        var personeller = await _db.Personeller.ToListAsync();
        return Ok(personeller);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Tek(int id)
    {
        var personel = await _db.Personeller.FindAsync(id);
        if (personel == null) return NotFound("Personel bulunamadı");
        return Ok(personel);
    }
    [HttpGet("aktif")]
    public async Task<IActionResult> Aktifler()
    {
        var personeller = await _db.Personeller.Where(x => x.Aktif).ToListAsync();
        return Ok(personeller);
    }
    [HttpPost]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Ekle(Personel personel)
    {
        if (string.IsNullOrWhiteSpace(personel.Ad))
        return BadRequest("Ad boş olamaz");

        if (string.IsNullOrWhiteSpace(personel.SicilNo))
        return BadRequest("Sicil No boş olamaz");
        
        _db.Personeller.Add(personel);
        await _db.SaveChangesAsync();
        return Ok(personel);
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Guncelle(int id, Personel yeniPersonel)
    {
         if (string.IsNullOrWhiteSpace(yeniPersonel.Ad))
        return BadRequest("Ad boş olamaz");

        if (string.IsNullOrWhiteSpace(yeniPersonel.SicilNo))
        return BadRequest("Sicil No boş olamaz");

        var personel = await _db.Personeller.FindAsync(id);
        if (personel == null) return NotFound("Personel bulunamadi");

        personel.Ad = yeniPersonel.Ad;
        personel.SicilNo = yeniPersonel.SicilNo;
        personel.Bolge = yeniPersonel.Bolge;
        personel.Unvan = yeniPersonel.Unvan;
        personel.Aktif = yeniPersonel.Aktif;

        if (string.IsNullOrWhiteSpace(personel.Ad))
        return BadRequest("Ad boş olamaz");

    if (string.IsNullOrWhiteSpace(personel.SicilNo))
        return BadRequest("Sicil No boş olamaz");

        await _db.SaveChangesAsync();
        return Ok(personel);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Silme(int id)
    {
        var personel = await _db.Personeller.FindAsync(id);
        if (personel == null) return NotFound("Personel bulunamadi");
        _db.Personeller.Remove(personel);
        await _db.SaveChangesAsync();
        return Ok("Personel silindi");
    }

}