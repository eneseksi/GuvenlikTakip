import { useState, useEffect } from "react";
import { API, authHeader } from "../api";

function RaporSayfasi() {
  const [noktaVardiya, setNoktaVardiya] = useState([]);
  const [personelVardiya, setPersonelVardiya] = useState([]);
  const [gorevDurumu, setGorevDurumu] = useState([]);

  const raporGetir = () => {
    fetch(`${API}/api/Rapor/gorev-durumu`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setGorevDurumu(veri));
    fetch(`${API}/api/Rapor/personel-vardiya`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setPersonelVardiya(veri));

    fetch(`${API}/api/Rapor/nokta-vardiya`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((veri) => setNoktaVardiya(veri));
  };

  useEffect(() => {
    raporGetir();
  }, []);

  return (
    <div>
      <h1>Raporlar</h1>

      <h2>Noktaya Göre Vardiya Sayısı</h2>
      <ul>
        {noktaVardiya.map((r) => (
          <li key={r.noktaAdi}>
            {r.noktaAdi} — {r.vardiyaSayisi} vardiya
          </li>
        ))}
      </ul>
      <h2>Personele Göre Vardiya Sayısı</h2>
      <ul>
        {personelVardiya.map((r) => (
          <li key={r.personelAdi}>
            {r.personelAdi} — {r.vardiyaSayisi} vardiya
          </li>
        ))}
      </ul>
      <h2>Görev Durumu</h2>
      <ul>
        {gorevDurumu.map((r) => (
          <li key={r.durum ? "tamam" : "bekliyor"}>
            {r.durum ? "Tamamlandı" : "Bekliyor"} — {r.sayi} görev
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RaporSayfasi;
