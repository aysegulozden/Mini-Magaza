import { useEffect, useState } from "react";
import api from "../api/axios";
import Yukleniyor from "../components/Yukleniyor";

const bosForm = {
  ad: "",
  kategori: "Elektronik",
  fiyat: "",
  stok: "",
  aciklama: "",
  resim: "",
};

function Admin() {
  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [form, setForm] = useState(bosForm);
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const [kayitYukleniyor, setKayitYukleniyor] = useState(false);

  const urunleriGetir = async () => {
    try {
      setYukleniyor(true);
      const res = await api.get("/urunler");
      setUrunler(res.data);
    } catch (err) {
      console.log(err);
      alert("Ürünler yüklenirken hata oluştu");
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    urunleriGetir();
  }, []);

  const handleDegisim = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const formuTemizle = () => {
    setForm(bosForm);
    setDuzenlenenId(null);
  };

  const handleGonder = async (e) => {
    e.preventDefault();

    if (!form.ad || !form.fiyat || !form.resim) {
      alert("Lütfen ad, fiyat ve resim alanlarını doldurun");
      return;
    }

    const yeniUrun = {
      ...form,
      fiyat: Number(form.fiyat),
      stok: Number(form.stok) || 0,
    };

    try {
      setKayitYukleniyor(true);
      if (duzenlenenId) {
        // Ürün güncellemesi
        await api.put(`/urunler/${duzenlenenId}`, { ...yeniUrun, id: duzenlenenId });
      } else {
        // Yeni ürün ekleme
        await api.post("/urunler", yeniUrun);
      }
      formuTemizle();
      urunleriGetir();
    } catch (err) {
      console.log(err);
      alert("Kaydetme sırasında bir hata oluştu");
    } finally {
      setKayitYukleniyor(false);
    }
  };

  const handleDuzenle = (urun) => {
    setForm({
      ad: urun.ad,
      kategori: urun.kategori,
      fiyat: urun.fiyat,
      stok: urun.stok,
      aciklama: urun.aciklama,
      resim: urun.resim,
    });
    setDuzenlenenId(urun.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSil = async (id) => {
    if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;

    try {
      await api.delete(`/urunler/${id}`);
      urunleriGetir();
    } catch (err) {
      console.log(err);
      alert("Silme sırasında bir hata oluştu");
    }
  };

  if (yukleniyor) return <Yukleniyor />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Ürün Yönetimi</h1>

      <div className="grid lg:grid-cols-2 gap-6">
      
        <form
          onSubmit={handleGonder}
          className="bg-white rounded-lg shadow p-5 h-fit"
        >
          <h2 className="font-semibold text-lg mb-4">
            {duzenlenenId ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
          </h2>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-700">Ürün Adı *</label>
              <input
                type="text"
                name="ad"
                value={form.ad}
                onChange={handleDegisim}
                className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-700">Kategori</label>
                <select
                  name="kategori"
                  value={form.kategori}
                  onChange={handleDegisim}
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                >
                  <option>Elektronik</option>
                  <option>Giyim</option>
                  <option>Aksesuar</option>
                  <option>Ev Aletleri</option>
                  <option>Kitap</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-700">Stok</label>
                <input
                  type="number"
                  name="stok"
                  value={form.stok}
                  onChange={handleDegisim}
                  min="0"
                  className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-700">Fiyat (₺) *</label>
              <input
                type="number"
                name="fiyat"
                value={form.fiyat}
                onChange={handleDegisim}
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Resim URL *</label>
              <input
                type="text"
                name="resim"
                value={form.resim}
                onChange={handleDegisim}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Açıklama</label>
              <textarea
                name="aciklama"
                value={form.aciklama}
                onChange={handleDegisim}
                rows="3"
                className="w-full border border-gray-300 rounded px-3 py-2 mt-1"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              disabled={kayitYukleniyor}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded font-medium disabled:bg-gray-400"
            >
              {kayitYukleniyor
                ? "Kaydediliyor..."
                : duzenlenenId
                ? "Güncelle"
                : "Ekle"}
            </button>
            {duzenlenenId && (
              <button
                type="button"
                onClick={formuTemizle}
                className="px-4 border border-gray-300 rounded hover:bg-gray-50"
              >
                İptal
              </button>
            )}
          </div>
        </form>

        {/* Ürün Listesi */}
        <div className="bg-white rounded-lg shadow p-5">
          <h2 className="font-semibold text-lg mb-4">
            Mevcut Ürünler ({urunler.length})
          </h2>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {urunler.map((u) => (
              <div
                key={u.id}
                className="flex items-center gap-3 border border-gray-100 rounded p-2 hover:bg-gray-50"
              >
                <img
                  src={u.resim}
                  alt={u.ad}
                  className="w-14 h-14 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{u.ad}</p>
                  <p className="text-sm text-gray-500">
                    {u.fiyat} ₺ - Stok: {u.stok}
                  </p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleDuzenle(u)}
                    className="px-2 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleSil(u.id)}
                    className="px-2 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
