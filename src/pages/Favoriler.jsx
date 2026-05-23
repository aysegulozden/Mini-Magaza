import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import UrunKart from "../components/UrunKart";

function Favoriler() {
  const liste = useSelector((state) => state.favori.liste);

  if (liste.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-7xl mb-4">💔</div>
        <h2 className="text-2xl font-semibold mb-2">Henüz favoriniz yok</h2>
        <p className="text-gray-600 mb-6">
          Beğendiğiniz ürünlerin kalp ikonuna basarak favorilerinize ekleyebilirsiniz.
        </p>
        <Link
          to="/"
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
        >
          Ürünleri Keşfet
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Favorilerim ({liste.length})
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {liste.map((urun) => (
          <UrunKart key={urun.id} urun={urun} />
        ))}
      </div>
    </div>
  );
}

export default Favoriler;
