import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axios";
import { sepeteEkle } from "../store/sepetSlice";
import { favoriDegistir } from "../store/favoriSlice";
import Yukleniyor from "../components/Yukleniyor";

function UrunDetay() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [adet, setAdet] = useState(1);

  const favoriler = useSelector((state) => state.favori.liste);
  const favoridemi = urun ? favoriler.some((x) => x.id === urun.id) : false;

  useEffect(() => {
    const getir = async () => {
      try {
        setYukleniyor(true);
        const res = await api.get(`/urunler/${id}`);
        setUrun(res.data);
      } catch (err) {
        console.log(err);
        setUrun(null);
      } finally {
        setYukleniyor(false);
      }
    };
    getir();
  }, [id]);

  if (yukleniyor) return <Yukleniyor />;

  if (!urun) {
    return (
      <div className="max-w-2xl mx-auto mt-10 text-center">
        <p className="text-lg text-gray-700">Ürün bulunamadı.</p>
        <Link to="/" className="text-orange-500 underline mt-3 inline-block">
          Ana sayfaya dön
        </Link>
      </div>
    );
  }

  const sepeteEkleHandler = () => {
    for (let i = 0; i < adet; i++) {
      dispatch(sepeteEkle(urun));
    }
    navigate("/sepet");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="text-gray-600 hover:text-orange-500 mb-4 flex items-center gap-1"
      >
        ← Geri Dön
      </button>

      <div className="bg-white rounded-lg shadow p-6 grid md:grid-cols-2 gap-8">
        <img
          src={urun.resim}
          alt={urun.ad}
          className="w-full h-80 object-cover rounded-lg"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/500x400?text=Resim+Yok";
          }}
        />

        <div>
          <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
            {urun.kategori}
          </span>
          <h1 className="text-3xl font-bold mt-2">{urun.ad}</h1>
          <p className="text-gray-600 mt-3">{urun.aciklama}</p>

          <div className="mt-5 text-3xl font-bold text-orange-600">
            {urun.fiyat} ₺
          </div>

          <p
            className={`mt-2 text-sm ${
              urun.stok > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {urun.stok > 0 ? `Stokta ${urun.stok} adet var` : "Stokta yok"}
          </p>

          {urun.stok > 0 && (
            <div className="flex items-center gap-2 mt-5">
              <span className="text-gray-700">Adet:</span>
              <button
                onClick={() => setAdet((a) => Math.max(1, a - 1))}
                className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
              >
                -
              </button>
              <span className="w-10 text-center">{adet}</span>
              <button
                onClick={() => setAdet((a) => Math.min(urun.stok, a + 1))}
                className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={sepeteEkleHandler}
              disabled={urun.stok === 0}
              className={`flex-1 py-3 rounded font-medium text-white ${
                urun.stok === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              🛒 Sepete Ekle
            </button>

            <button
              onClick={() => dispatch(favoriDegistir(urun))}
              className="px-4 border border-gray-300 rounded hover:bg-gray-50 text-2xl"
            >
              {favoridemi ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UrunDetay;
