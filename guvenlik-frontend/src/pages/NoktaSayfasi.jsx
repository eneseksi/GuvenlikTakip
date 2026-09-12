import { useState, useEffect } from "react";
import { API, authHeader } from "../api";

function NoktaSayfasi() {
  const [noktalar, setNoktalar] = useState([]);
  const [ad, setAd] = useState("");
  const [adres, setAdres] = useState("");
  const [sektor, setSektor] = useState("");
  const [aktif, setAktif] = useState(true);
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const rol = localStorage.getItem("rol");
  const yonetici = rol === "Yonetici";
  const vazgec = () => {
    setDuzenlenenId(null);
    setAd("");
    setAdres("");
    setSektor("");
    setAktif(true);
  };
  const noktalariGetir = () => {
    fetch(`${API}/api/Nokta`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setNoktalar(veri));
  };

  const noktaEkle = () => {
    fetch(`${API}/api/Nokta`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({ ad, adres, sektor, aktif }),
    })
      .then((res) => res.json())
      .then(() => {
        noktalariGetir();
        setAd("");
        setAdres("");
        setSektor("");
        setAktif(true);
      });
  };
  const noktaSil = (id) => {
    fetch(`${API}/api/Nokta/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    }).then(() => noktalariGetir());
  };
  const duzenlemeBaslat = (Nokta) => {
    setDuzenlenenId(Nokta.id);
    setAd(Nokta.ad);
    setAdres(Nokta.adres);
    setSektor(Nokta.sektor);
    setAktif(Nokta.aktif);
  };
  const noktaGuncelle = () => {
    fetch(`${API}/api/Nokta/${duzenlenenId}`, {
      method: "PUT",
      headers: authHeader(),
      body: JSON.stringify({ ad, adres, sektor, aktif }),
    })
      .then((res) => res.json())
      .then(() => {
        noktalariGetir();
        vazgec(); 
      });
  };

  useEffect(() => {
    noktalariGetir();
  }, []);

  return (
    <div className="icerik">
      <h1>Noktalar</h1>
      {yonetici && (
        <div>
          <input
            placeholder="Ad"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
          />
          <input
            placeholder="Adres"
            value={adres}
            onChange={(e) => setAdres(e.target.value)}
          />
          <input
            placeholder="Sektor"
            value={sektor}
            onChange={(e) => setSektor(e.target.value)}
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
              <button onClick={noktaGuncelle}>Güncelle</button>
              <button onClick={vazgec}>Vazgeç</button>
            </>
          ) : (
            <button onClick={noktaEkle}>Ekle</button>
          )}
        </div>
      )}
      <ul>
        {noktalar.map((n) => (
          <li key={n.id}>
            <span>
              {n.ad} — {n.adres} — {n.sektor}
              <span className={n.aktif ? "durum-aktif" : "durum-pasif"}>
                {n.aktif ? " ✓ Aktif" : " • Pasif"}
              </span>
            </span>
            {yonetici && (
              <div>
                <button className="duzenle" onClick={() => duzenlemeBaslat(n)}>
                  Düzenle
                </button>
                <button onClick={() => noktaSil(n.id)}>Sil</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoktaSayfasi;
