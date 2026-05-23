import { useEffect, useState } from "react";
import api from "../api/axios";
import UrunKart from "../components/UrunKart";
import Yukleniyor from "../components/Yukleniyor";

function AnaSayfa() {
  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState("");

  const [arama, setArama] = useState("");
  const [secilenKategori, setSecilenKategori] = useState("hepsi");
  const [siralama, setSiralama] = useState("varsayilan");

  useEffect(() => {
    const veriCek = async () => {
      try {
        setYukleniyor(true);
        const res = await api.get("/urunler");
        setUrunler(res.data);
      } catch (err) {
        console.log("hata:", err);
        setHata("Ürünler getirilemedi. JSON Server çalışıyor mu?");
      } finally {
        setYukleniyor(false);
      }
    };
    veriCek();
  }, []);

  
  const kategoriler = ["hepsi", ...new Set(urunler.map((u) => u.kategori))];


  let gosterilecek = urunler.filter((u) => {
    const aramaEslesme = u.ad.toLowerCase().includes(arama.toLowerCase());
    const kategoriEslesme =
      secilenKategori === "hepsi" || u.kategori === secilenKategori;
    return aramaEslesme && kategoriEslesme;
  });


  if (siralama === "fiyatArtan") {
    gosterilecek = [...gosterilecek].sort((a, b) => a.fiyat - b.fiyat);
  } else if (siralama === "fiyatAzalan") {
    gosterilecek = [...gosterilecek].sort((a, b) => b.fiyat - a.fiyat);
  } else if (siralama === "isim") {
    gosterilecek = [...gosterilecek].sort((a, b) => a.ad.localeCompare(b.ad));
  }

  if (yukleniyor) return <Yukleniyor />;

  if (hata) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-red-50 border border-red-200 rounded-lg text-center">
        <p className="text-red-700">{hata}</p>
        <p className="text-sm text-gray-600 mt-2">
          Terminalde <code className="bg-gray-200 px-2 py-1 rounded">npm run server</code> komutunu çalıştırın.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl p-8 mb-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold">Hoş Geldiniz!</h1>
        <p className="mt-2 opacity-90">Beğendiğiniz ürünleri keşfedin</p>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Ürün ara..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
          className="flex-1 min-w-[200px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <select
          value={secilenKategori}
          onChange={(e) => setSecilenKategori(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        >
          {kategoriler.map((k) => (
            <option key={k} value={k}>
              {k === "hepsi" ? "Tüm Kategoriler" : k}
            </option>
          ))}
        </select>

        <select
          value={siralama}
          onChange={(e) => setSiralama(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="varsayilan">Sırala</option>
          <option value="fiyatArtan">Fiyat (Artan)</option>
          <option value="fiyatAzalan">Fiyat (Azalan)</option>
          <option value="isim">İsme Göre</option>
        </select>
      </div>

      <p className="text-sm text-gray-600 mb-3">
        {gosterilecek.length} ürün listeleniyor
      </p>

      {gosterilecek.length === 0 ? (
        <div className="bg-white rounded-lg p-10 text-center text-gray-500">
          Aradığınız kriterlere uygun ürün bulunamadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gosterilecek.map((urun) => (
            <UrunKart key={urun.id} urun={urun} />
          ))}
        </div>
      )}
    </div>
  );
}

export default AnaSayfa;
