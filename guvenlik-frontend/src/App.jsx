import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import PersonelSayfasi from "./pages/PersonelSayfasi";
import NoktaSayfasi from "./pages/NoktaSayfasi";
import VardiyaSayfasi from "./pages/VardiyaSayfasi";
import GorevSayfasi from "./pages/GorevSayfasi";
import GirisSayfasi from "./pages/GirisSayfasi";
import KorumaliRota from "./pages/KorumaliRota";
import RaporSayfasi from "./pages/RaporSayfasi";
import KullanicilarSayfasi from "./pages/KullanicilarSayfasi";


function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  const cikisYap = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");
    navigate("/giris");
  };
  return (
    <div>
      {token && (
        <nav>
          <Link to="/personeller">Personeller</Link>
          {" | "}
          <Link to="/noktalar">Noktalar</Link>
          {" | "}
          <Link to="/vardiyalar">Vardiyalar</Link>
          {" | "}
          <Link to="/gorevler">Gorevler</Link>
          {" | "}
          {rol === "Yonetici" && (
  <>
    {" | "}
    <Link to="/kullanicilar">Kullanıcılar</Link>
  </>
)}
          <button onClick={cikisYap}>Çıkış</button>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Navigate to="/personeller" />} />
        <Route
          path="/personeller"
          element={
            <KorumaliRota>
              <PersonelSayfasi />
            </KorumaliRota>
          }
        />
        <Route
          path="/noktalar"
          element={
            <KorumaliRota>
              <NoktaSayfasi />
            </KorumaliRota>
          }
        />
        <Route
          path="/vardiyalar"
          element={
            <KorumaliRota>
              <VardiyaSayfasi />
            </KorumaliRota>
          }
        />
        <Route
          path="/gorevler"
          element={
            <KorumaliRota>
              <GorevSayfasi />
            </KorumaliRota>
          }
        />
        <Route
          path="/raporlar"
          element={
            <KorumaliRota>
              <RaporSayfasi />
            </KorumaliRota>
          }
        />
        <Route 
        path="/kullanicilar" 
        element={
         <KorumaliRota>
            <KullanicilarSayfasi />
          </KorumaliRota>
        } />
        
        <Route path="/giris" element={<GirisSayfasi />} />
      </Routes>
    </div>
  );
}

export default App;
