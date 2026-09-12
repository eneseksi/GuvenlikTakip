
import { API, authHeader } from "../api";
import { useState, useEffect } from "react";

function KullanicilarSayfasi() {
  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [mesaj, setMesaj] = useState("");
  const [kullanicilar, setKullanicilar] = useState([]);
  
  useEffect(() => {
  kullanicilariGetir();
}, []);
  const kullanicilariGetir = () => {
  fetch(`${API}/api/Auth/kullanicilar`, {
    headers: authHeader(),
  })
    .then((res) => res.json())
    .then((veri) => setKullanicilar(veri));
};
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
        kullanicilariGetir();
      })
      .catch((err) => setMesaj(err.message));
  };
  const kullaniciSil = (id) => {
  fetch(`${API}/api/Auth/kullanici/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  }).then(() => kullanicilariGetir());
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
<ul>
  {kullanicilar.map((k) => (
  <li key={k.id}>
    <span>
      {k.kullaniciAdi}
      <span className={k.rol === "Yonetici" ? "durum-aktif" : "durum-pasif"}>
        {" "}— {k.rol}
      </span>
    </span>
    {k.rol !== "Yonetici" && (
  <div>
    <button onClick={() => kullaniciSil(k.id)}>Sil</button>
  </div>
)}
  </li>
))}

</ul>
    </div>
  );
}


export default KullanicilarSayfasi;