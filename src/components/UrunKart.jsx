import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { sepeteEkle } from "../store/sepetSlice";
import { favoriDegistir } from "../store/favoriSlice";

function UrunKart({ urun }) {
  const dispatch = useDispatch();
  const favoriler = useSelector((state) => state.favori.liste);

  const favoridemi = favoriler.some((x) => x.id === urun.id);
  const stoktaYok = urun.stok === 0;

  const handleSepete = () => {
    if (stoktaYok) return;
    dispatch(sepeteEkle(urun));
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <Link to={`/urun/${urun.id}`} className="block">
        <div className="relative">
          <img
            src={urun.resim}
            alt={urun.ad}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x300?text=Resim+Yok";
            }}
          />
          {stoktaYok && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              Stokta Yok
            </span>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-gray-500">{urun.kategori}</span>
        <Link to={`/urun/${urun.id}`}>
          <h3 className="font-semibold text-gray-800 mt-1 hover:text-orange-500">
            {urun.ad}
          </h3>
        </Link>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-orange-600">
            {urun.fiyat} ₺
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => dispatch(favoriDegistir(urun))}
              className="text-2xl"
              title="Favorilere ekle"
            >
              {favoridemi ? "❤️" : "🤍"}
            </button>

            <button
              onClick={handleSepete}
              disabled={stoktaYok}
              className={`px-3 py-1 rounded text-sm font-medium ${
                stoktaYok
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
            >
              Sepete Ekle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UrunKart;
