import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AnaSayfa from "./pages/AnaSayfa";
import UrunDetay from "./pages/UrunDetay";
import Sepet from "./pages/Sepet";
import Favoriler from "./pages/Favoriler";
import Admin from "./pages/Admin";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/urun/:id" element={<UrunDetay />} />
        <Route path="/sepet" element={<Sepet />} />
        <Route path="/favoriler" element={<Favoriler />} />
        <Route path="/admin" element={<Admin />} />
        <Route
          path="*"
          element={
            <div className="text-center py-20">
              <h1 className="text-4xl font-bold">404</h1>
              <p className="text-gray-600 mt-2">Sayfa bulunamadı</p>
            </div>
          }
        />
      </Routes>

      <footer className="bg-white border-t mt-10 py-6 text-center text-sm text-gray-500">
        © 2024 Mini Mağaza - React öğrenme projesi
      </footer>
    </div>
  );
}

export default App;
