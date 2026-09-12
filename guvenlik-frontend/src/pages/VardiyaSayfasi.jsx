import { useState, useEffect } from "react";
import { API, authHeader } from "../api";

function VardiyaSayfasi() {
  const [personeller, setPersoneller] = useState([]);
  const [noktalar, setNoktalar] = useState([]);
  const [personelId, setPersonelId] = useState("");
  const [noktaId, setNoktaId] = useState("");
  const [baslangicZamani, setBaslangicZamani] = useState("");
  const [bitisZamani, setBitisZamani] = useState("");
  const [vardiyalar, setVardiyalar] = useState([]);
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const rol = localStorage.getItem("rol");
  const yonetici = rol === "Yonetici";

  const vardiyalariGetir = () => {
    fetch(`${API}/api/Vardiya`, {
    headers: authHeader(),
  })
      .then((res) => res.json())
      .then((veri) => setVardiyalar(veri));
  };

  const vardiyaEkle = () => {
    fetch(`${API}/api/Vardiya`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({
        baslangicZamani,
        bitisZamani,
        personelId: Number(personelId),
        noktaId: Number(noktaId),
      }),
    })
      .then((res) => res.json())
      .then(() => {
        vardiyalariGetir();
        setPersonelId("");
        setNoktaId("");
        setBaslangicZamani("");
        setBitisZamani("");
      });
  };

  const vardiyaSil = (id) => {
    fetch(`${API}/api/Vardiya/${id}`, {
      method: "DELETE",
      headers: authHeader()
    })
      .then(() => vardiyalariGetir());
  };
  const vazgec = () => {
  setDuzenlenenId(null);
  setPersonelId("");
  setNoktaId("");
  setBaslangicZamani("");
  setBitisZamani("");
  };
  const duzenlemeBaslat = (vardiya) => {
  setDuzenlenenId(vardiya.id);
  setPersonelId(vardiya.personelId);
  setNoktaId(vardiya.noktaId);
  setBaslangicZamani(vardiya.baslangicZamani.slice(0, 16));
  setBitisZamani(vardiya.bitisZamani.slice(0, 16));
};
const vardiyaGuncelle = () => {
  fetch(`${API}/api/Vardiya/${duzenlenenId}`, {
    method: "PUT",
    headers: authHeader(),
    body: JSON.stringify({
      baslangicZamani,
      bitisZamani,
      personelId: Number(personelId),
      noktaId: Number(noktaId),
    }),
  })
    .then((res) => res.json())
    .then(() => {
      vardiyalariGetir();
      vazgec();
    });
};

  useEffect(() => {
    vardiyalariGetir();

    fetch(`${API}/api/Personel`,{
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setPersoneller(veri));

    fetch(`${API}/api/Nokta`,{
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setNoktalar(veri));
  }, []);

  return (
    <div className="icerik">
      <h1>Vardiyalar</h1>
      {yonetici && (
      <div>
        <select value={personelId} onChange={(e) => setPersonelId(e.target.value)}>
          <option value="">Personel seçin</option>
          {personeller.map((p) => (
            <option key={p.id} value={p.id}>{p.ad}</option>
          ))}
        </select>

        <select value={noktaId} onChange={(e) => setNoktaId(e.target.value)}>
          <option value="">Nokta seçin</option>
          {noktalar.map((n) => (
            <option key={n.id} value={n.id}>{n.ad}</option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={baslangicZamani}
          onChange={(e) => setBaslangicZamani(e.target.value)}
        />
        <input
          type="datetime-local"
          value={bitisZamani}
          onChange={(e) => setBitisZamani(e.target.value)}
        />

        {duzenlenenId ? (
  <>
    <button onClick={vardiyaGuncelle}>Güncelle</button>
    <button onClick={vazgec}>Vazgeç</button>
  </>
) : (
  <button onClick={vardiyaEkle}>Ekle</button>
)}
      </div> 
      
      )}

      <ul>
        {vardiyalar.map((v) => (
          <li key={v.id}>
            <span>
              {v.personelAdi} — {v.noktaAdi} — {new Date(v.baslangicZamani).toLocaleString("tr-TR")} / {new Date(v.bitisZamani).toLocaleString("tr-TR")}
            </span>
            {yonetici && (
              <div>
                <button className="duzenle" onClick={() => duzenlemeBaslat(v)}>Düzenle</button>
                <button onClick={() => vardiyaSil(v.id)}>Sil</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VardiyaSayfasi;