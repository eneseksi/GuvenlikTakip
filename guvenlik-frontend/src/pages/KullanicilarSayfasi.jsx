import { useState } from "react";
import { API, authHeader } from "../api";

function KullanicilarSayfasi() {
  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [mesaj, setMesaj] = useState("");

  const kullaniciEkle = () => {
    if (kullaniciAdi.trim() === "" || sifre.trim() === "") return;

    fetch(`${API}/api/Auth/kayit`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({ kullaniciAdi, sifre }),
    })
      .then(async (res) => {
        const metin = await res.text();
        if (!res.ok) throw new Error(metin);
        return metin;
      })
      .then((metin) => {
        setMesaj(metin);
        setKullaniciAdi("");
        setSifre("");
      })
      .catch((err) => setMesaj(err.message));
  };

  return (
    <div className="icerik">
      <h1>Kullanıcı Ekle</h1>
      <div>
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
        <button onClick={kullaniciEkle}>Ekle</button>
      </div>
      {mesaj && <p>{mesaj}</p>}
    </div>
  );
}

export default KullanicilarSayfasi;