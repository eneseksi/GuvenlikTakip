import { useState, useEffect } from "react";
import { API, authHeader } from "../api";

function PersonelSayfasi() {
  const [personeller, setPersoneller] = useState([]);
  const [ad, setAd] = useState("");
  const [sicilNo, setSicilNo] = useState("");
  const [bolge, setBolge] = useState("");
  const [unvan, setUnvan] = useState("");
  const [aktif, setAktif] = useState(true);
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const rol = localStorage.getItem("rol");
  const yonetici = rol === "Yonetici";
  const vazgec = () => {
    setDuzenlenenId(null);
    setAd("");
    setSicilNo("");
    setBolge("");
    setUnvan("");
    setAktif(true);
  };

  const personelleriGetir = () => {
    fetch(`${API}/api/Personel`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setPersoneller(veri));
  };
  const personelEkle = () => {
    fetch(`${API}/api/Personel`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({ ad, sicilNo, bolge, unvan, aktif }),
    })
      .then((res) => res.json())
      .then(() => {
        personelleriGetir();
        setAd("");
        setSicilNo("");
        setBolge("");
        setUnvan("");
        setAktif(true);
      });
  };
  const personelSil = (id) => {
    fetch(`${API}/api/Personel/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    }).then(() => personelleriGetir());
  };
  const duzenlemeBaslat = (personel) => {
    setDuzenlenenId(personel.id);
    setAd(personel.ad);
    setSicilNo(personel.sicilNo);
    setBolge(personel.bolge);
    setUnvan(personel.unvan);
    setAktif(personel.aktif);
  };
  const personelGuncelle = () => {
    fetch(`${API}/api/Personel/${duzenlenenId}`, {
      method: "PUT",
      headers: authHeader(),
      body: JSON.stringify({ ad, sicilNo, bolge, unvan, aktif }),
    })
      .then((res) => res.json())
      .then(() => {
        personelleriGetir();
        vazgec(); // formu temizle + ekleme moduna dön
      });
  };

  useEffect(() => {
    personelleriGetir();
  }, []);

  return (
    <div className="icerik">
      <h1>Personeller</h1>
      {yonetici && (
        <div>
          <input
            placeholder="Ad"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
          />
          <input
            placeholder="Sicil No"
            value={sicilNo}
            onChange={(e) => setSicilNo(e.target.value)}
          />
          <input
            placeholder="Bölge"
            value={bolge}
            onChange={(e) => setBolge(e.target.value)}
          />
          <input
            placeholder="Unvan"
            value={unvan}
            onChange={(e) => setUnvan(e.target.value)}
          />
          <label>
            Aktif
            <input
              type="checkbox"
              checked={aktif}
              onChange={(e) => setAktif(e.target.checked)}
            />
          </label>
          {duzenlenenId ? (
            <>
              <button onClick={personelGuncelle}>Güncelle</button>
              <button onClick={vazgec}>Vazgeç</button>
            </>
          ) : (
            <button onClick={personelEkle}>Ekle</button>
          )}
        </div>
      )}
      <ul>
        {personeller.map((p) => (
          <li key={p.id}>
            <span>
              {p.ad} — {p.sicilNo} — {p.bolge} — {p.unvan}
              <span className={p.aktif ? "durum-aktif" : "durum-pasif"}>
                {p.aktif ? " ✓ Aktif" : " • Pasif"}
              </span>
            </span>
            {yonetici && (
              <div>
                <button className="duzenle" onClick={() => duzenlemeBaslat(p)}>
                  Düzenle
                </button>
                <button onClick={() => personelSil(p.id)}>Sil</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PersonelSayfasi;
