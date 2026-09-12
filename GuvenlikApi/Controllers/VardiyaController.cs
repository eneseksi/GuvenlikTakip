using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
[Authorize]  
public class VardiyaController : ControllerBase
{
    private readonly AppDbContext _db;

    public VardiyaController(AppDbContext db)
    {
        _db = db;
    }
    [HttpGet]
    public async Task<IActionResult> Hepsi()
    {
        var vardiyalar = await _db.Vardiyalar
            .Include(v => v.Personel)
            .Include(v => v.Nokta)
            .Select(v => new VardiyaDto
            {
                Id = v.Id,
                BaslangicZamani = v.BaslangicZamani,
                BitisZamani = v.BitisZamani,
                PersonelId = v.PersonelId,
                PersonelAdi = v.Personel!.Ad,
                NoktaId = v.NoktaId,
                NoktaAdi = v.Nokta!.Ad
            })
            .ToListAsync();


        return Ok(vardiyalar);
    }
    [HttpPost]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Ekle(VardiyaEkleDto dto)
    {   

        if (dto.PersonelId <= 0)
            return BadRequest("Personel seçilmeli");

        if (dto.NoktaId <= 0)
            return BadRequest("Nokta seçilmeli");

        if (dto.BitisZamani <= dto.BaslangicZamani)
            return BadRequest("Bitiş zamanı, başlangıçtan sonra olmalı");
        var vardiya = new Vardiya
        {
            BaslangicZamani = dto.BaslangicZamani,
            BitisZamani = dto.BitisZamani,
            PersonelId = dto.PersonelId,
            NoktaId = dto.NoktaId
        };
        
        _db.Vardiyalar.Add(vardiya);
        await _db.SaveChangesAsync();
        return Ok(vardiya);
    }
    [HttpGet("{id}")]
    public async Task<IActionResult> Tek(int id)
    {
        var vardiya = await _db.Vardiyalar
            .Include(v => v.Personel)
            .Include(v => v.Nokta)
            .FirstOrDefaultAsync(v => v.Id == id);

        if (vardiya == null) return NotFound("vardiya bulunamadı");
        return Ok(vardiya);
    }
    [HttpGet("personel/{personelId}")]
    public async Task<IActionResult> PersonelinVardiyalari(int PersonelId)
    {
        var vardiyalar = await _db.Vardiyalar.Where(v => v.PersonelId == PersonelId)
            .Include(v => v.Personel)
            .Include(v => v.Nokta)
            .ToListAsync();

        return Ok(vardiyalar);
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Guncelle(int id, Vardiya yeniVardiya)
    {   
        if (yeniVardiya.PersonelId <= 0)
            return BadRequest("Personel seçilmeli");

        if (yeniVardiya.NoktaId <= 0)
            return BadRequest("Nokta seçilmeli");

        if (yeniVardiya.BitisZamani <= yeniVardiya.BaslangicZamani)
            return BadRequest("Bitiş zamanı, başlangıçtan sonra olmalı");

        var vardiya = await _db.Vardiyalar.FindAsync(id);
        if (vardiya == null) return NotFound("Vardiya bulunamadi");

        vardiya.BaslangicZamani = yeniVardiya.BaslangicZamani;
        vardiya.BitisZamani = yeniVardiya.BitisZamani;
        vardiya.PersonelId = yeniVardiya.PersonelId;
        vardiya.NoktaId = yeniVardiya.NoktaId;

        await _db.SaveChangesAsync();
        return Ok(vardiya);
    }
    [HttpDelete("{id}")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Silme(int id)
    {
        var vardiya = await _db.Vardiyalar.FindAsync(id);
        if (vardiya == null) return NotFound("Vardiya bulunamadi");
        _db.Vardiyalar.Remove(vardiya);
        await _db.SaveChangesAsync();
        return Ok("Vardiya silindi");
    }
}
