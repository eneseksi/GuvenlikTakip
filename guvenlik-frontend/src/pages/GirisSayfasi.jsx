import { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

function GirisSayfasi() {
  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");
  const navigate = useNavigate();
  const gorevEkle = () => {
  if (aciklama.trim() === "" || vardiyaId === "") return;

  fetch(`${API}/api/Gorev`, {
    method: "POST",
    headers: authHeader(),
    body: JSON.stringify({
      aciklama,
      tamamlandi,
      vardiyaId: Number(vardiyaId),
    }),
  })
    .then(async (res) => {
      if (!res.ok) {
        const mesaj = await res.text();
        throw new Error(mesaj);
      }
      return res.json();
    })
    .then(() => {
      gorevleriGetir();
      setAciklama("");
      setTamamlandi(false);
      setVardiyaId("");
      setHata("");
    })
    .catch((err) => setHata(err.message));
};

  const girisYap = () => {
    fetch(`${API}/api/Auth/giris`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kullaniciAdi, sifre }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Kullanıcı adı veya şifre hatalı");
        return res.json();
      })
      .then((veri) => {
        localStorage.setItem("token", veri.token);
        localStorage.setItem("rol", veri.rol);
        navigate("/gorevler");
      })
      .catch((err) => setHata(err.message));
  };

  return (
    <div className="giris-sayfa">
      <div className="giris-kart">
        <h1>Giriş</h1>
        <input
          placeholder="Kullanıcı adı"
          value={kullaniciAdi}
          onChange={(e) => setKullaniciAdi(e.target.value)}
        />
        <input
          type="password"
          placeholder="Şifre"
          value={sifre}
          onChange={(e) => setSifre(e.target.value)}
        />
        <button onClick={girisYap}>Giriş Yap</button>
        {hata && <p style={{ color: "red" }}>{hata}</p>}
      </div>
    </div>
  );
}
export default GirisSayfasi;
