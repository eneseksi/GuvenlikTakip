import { useState, useEffect } from "react";
import { API, authHeader } from "../api";

function GorevSayfasi() {
  const [gorevler, setGorevler] = useState([]);
  const [vardiyalar, setVardiyalar] = useState([]);
  const [aciklama, setAciklama] = useState("");
  const [tamamlandi, setTamamlandi] = useState(false);
  const [vardiyaId, setVardiyaId] = useState("");
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const rol = localStorage.getItem("rol");
  const yonetici = rol === "Yonetici";
  const duzenlemeBaslat = (gorev) => {
    setDuzenlenenId(gorev.id);
    setAciklama(gorev.aciklama);
    setTamamlandi(gorev.tamamlandi);
    setVardiyaId(gorev.vardiyaId);
  };
  const vazgec = () => {
    setDuzenlenenId(null);
    setAciklama("");
    setTamamlandi(false);
    setVardiyaId("");
  };

  const gorevleriGetir = () => {
    fetch(`${API}/api/Gorev`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setGorevler(veri));
  };

  const vardiyalariGetir = () => {
    fetch(`${API}/api/Vardiya`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setVardiyalar(veri));
  };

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
      .then((res) => res.json())
      .then(() => {
        gorevleriGetir();
        setAciklama("");
        setTamamlandi(false);
        setVardiyaId("");
      });
  };
  const gorevSil = (id) => {
    fetch(`${API}/api/Gorev/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    }).then(() => gorevleriGetir());
  };
  const gorevGuncelle = () => {
    fetch(`${API}/api/Gorev/${duzenlenenId}`, {
      method: "PUT",
      headers: authHeader(),
      body: JSON.stringify({
        aciklama,
        tamamlandi,
        vardiyaId: Number(vardiyaId),
      }),
    })
      .then((res) => res.json())
      .then(() => {
        gorevleriGetir();
        vazgec();
      });
  };

  useEffect(() => {
    gorevleriGetir();
    vardiyalariGetir();
  }, []);

  return (
    <div className="icerik">
      <h1>Görevler</h1>

      {yonetici && (
        <div>
          <select
            value={vardiyaId}
            onChange={(e) => setVardiyaId(e.target.value)}
          >
            <option value="">Vardiya seçin</option>
            {vardiyalar.map((v) => (
              <option key={v.id} value={v.id}>
                {v.personelAdi} - {v.noktaAdi} -{" "}
                {new Date(v.baslangicZamani).toLocaleString("tr-TR")}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Açıklama"
            value={aciklama}
            onChange={(e) => setAciklama(e.target.value)}
          />

          <label>
            Tamamlandı
            <input
              type="checkbox"
              checked={tamamlandi}
              onChange={(e) => setTamamlandi(e.target.checked)}
            />
          </label>

          {duzenlenenId ? (
            <>
              <button onClick={gorevGuncelle}>Güncelle</button>
              <button onClick={vazgec}>Vazgeç</button>
            </>
          ) : (
            <button onClick={gorevEkle}>Ekle</button>
          )}
        </div>
      )}

      <ul>
        {gorevler.map((g) => (
          <li key={g.id}>
            <span>
              {g.aciklama} — {g.personelAdi} / {g.noktaAdi} —{" "}
              {new Date(g.baslangicZamani).toLocaleString("tr-TR")}
              <span className={g.tamamlandi ? "durum-aktif" : "durum-pasif"}>
                {g.tamamlandi ? " ✓ Tamamlandı" : " • Bekliyor"}
              </span>
            </span>
            {yonetici && (
              <div>
                <button onClick={() => duzenlemeBaslat(g)}>Düzenle</button>
                <button onClick={() => gorevSil(g.id)}>Sil</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default GorevSayfasi;
