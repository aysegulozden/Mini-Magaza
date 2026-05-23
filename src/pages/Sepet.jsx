import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  adetArttir,
  adetAzalt,
  sepettenCikar,
  sepetiTemizle,
} from "../store/sepetSlice";

function Sepet() {
  const dispatch = useDispatch();
  const urunler = useSelector((state) => state.sepet.urunler);

  const toplam = urunler.reduce((t, u) => t + u.fiyat * u.adet, 0);
  const kargo = toplam > 500 || toplam === 0 ? 0 : 29.9;
  const genelToplam = toplam + kargo;

  const handleSiparis = () => {
    alert("Siparişiniz alındı! (Bu bir demo projedir)");
    dispatch(sepetiTemizle());
  };

  if (urunler.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-2xl font-semibold mb-2">Sepetiniz boş</h2>
        <p className="text-gray-600 mb-6">
          Alışverişe başlamak için ürünleri inceleyin.
        </p>
        <Link
          to="/"
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
        >
          Ürünleri İncele
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Sepetim ({urunler.length} ürün)</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {urunler.map((urun) => (
            <div
              key={urun.id}
              className="bg-white rounded-lg shadow p-4 flex items-center gap-4"
            >
              <img
                src={urun.resim}
                alt={urun.ad}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <Link
                  to={`/urun/${urun.id}`}
                  className="font-medium hover:text-orange-500"
                >
                  {urun.ad}
                </Link>
                <p className="text-sm text-gray-500">{urun.kategori}</p>
                <p className="text-orange-600 font-semibold mt-1">
                  {urun.fiyat} ₺
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(adetAzalt(urun.id))}
                  className="w-7 h-7 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-8 text-center">{urun.adet}</span>
                <button
                  onClick={() => dispatch(adetArttir(urun.id))}
                  className="w-7 h-7 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <div className="text-right min-w-[80px]">
                <p className="font-bold">{(urun.fiyat * urun.adet).toFixed(2)} ₺</p>
                <button
                  onClick={() => dispatch(sepettenCikar(urun.id))}
                  className="text-red-500 text-sm hover:underline mt-1"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={() => {
              if (window.confirm("Sepetteki tüm ürünleri silmek istiyor musunuz?")) {
                dispatch(sepetiTemizle());
              }
            }}
            className="text-sm text-gray-500 hover:text-red-500 mt-3"
          >
            Sepeti Temizle
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-5 h-fit sticky top-20">
          <h3 className="font-semibold text-lg mb-4">Sipariş Özeti</h3>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Ara Toplam</span>
            <span>{toplam.toFixed(2)} ₺</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Kargo</span>
            <span>{kargo === 0 ? "Ücretsiz" : `${kargo} ₺`}</span>
          </div>
          {toplam < 500 && toplam > 0 && (
            <p className="text-xs text-gray-500 mt-1 mb-2">
              500 ₺ üzeri alışverişte kargo bedava
            </p>
          )}
          <hr className="my-3" />
          <div className="flex justify-between font-bold text-lg">
            <span>Toplam</span>
            <span className="text-orange-600">{genelToplam.toFixed(2)} ₺</span>
          </div>
          <button
            onClick={handleSiparis}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded mt-4 font-medium"
          >
            Siparişi Tamamla
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sepet;
