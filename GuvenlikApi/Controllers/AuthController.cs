using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;


[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{

    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public AuthController(AppDbContext db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

    [HttpPost("kayit")]
    [Authorize(Roles = "Yonetici")]
    public async Task<IActionResult> Kayit(KayitDto dto)
    {
        // 1. Kullanıcı adı zaten var mı kontrol et
        var mevcut = await _db.Kullanicilar
            .FirstOrDefaultAsync(k => k.KullaniciAdi == dto.KullaniciAdi);
        if (mevcut != null)
            return BadRequest("Bu kullanıcı adı zaten alınmış");

        // 2. Şifreyi hash'le
        var sifreHash = BCrypt.Net.BCrypt.HashPassword(dto.Sifre);

        // 3. Yeni kullanıcı oluştur
        var kullanici = new Kullanici
        {
            KullaniciAdi = dto.KullaniciAdi,
            SifreHash = sifreHash,
            Rol = "Personel"
        };

        // 4. Kaydet
        _db.Kullanicilar.Add(kullanici);
        await _db.SaveChangesAsync();

        return Ok("Kayıt başarılı");
    }
    [HttpGet("kullanicilar")]
[Authorize(Roles = "Yonetici")]
public async Task<IActionResult> Kullanicilar()
{
    var kullanicilar = await _db.Kullanicilar
        .Select(k => new
        {
            k.Id,
            k.KullaniciAdi,
            k.Rol
        })
        .ToListAsync();

    return Ok(kullanicilar);
}
[HttpDelete("kullanici/{id}")]
[Authorize(Roles = "Yonetici")]
public async Task<IActionResult> KullaniciSil(int id)
{
    var kullanici = await _db.Kullanicilar.FindAsync(id);
    if (kullanici == null) return NotFound("Kullanıcı bulunamadı");

    _db.Kullanicilar.Remove(kullanici);
    await _db.SaveChangesAsync();
    return Ok("Kullanıcı silindi");
}
[HttpPost("giris")]
public async Task<IActionResult> Giris(GirisDto dto)
{

    var kullanici = await _db.Kullanicilar
        .FirstOrDefaultAsync(k => k.KullaniciAdi == dto.KullaniciAdi);

 
    if (kullanici == null)
        return BadRequest("Kullanıcı adı veya şifre hatalı");


    bool dogruMu = BCrypt.Net.BCrypt.Verify(dto.Sifre, kullanici.SifreHash);


    if (!dogruMu)
        return BadRequest("Kullanıcı adı veya şifre hatalı");


    var token = TokenUret(kullanici);
return Ok(new { token, rol = kullanici.Rol });
}
private string TokenUret(Kullanici kullanici)
{
    // 1. Token'ın içine konacak bilgiler (claims)
    var claims = new[]
    {
        new Claim(ClaimTypes.Name, kullanici.KullaniciAdi),
        new Claim(ClaimTypes.Role, kullanici.Rol)
    };

    // 2. Gizli anahtarı al ve imzalama bilgisini hazırla
    var key = new SymmetricSecurityKey(
        Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    // 3. Token'ı oluştur
    var token = new JwtSecurityToken(
        issuer: _config["Jwt:Issuer"],
        claims: claims,
        expires: DateTime.Now.AddHours(2),
        signingCredentials: creds);

    // 4. Token'ı metne çevirip döndür
    return new JwtSecurityTokenHandler().WriteToken(token);
}
}