import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const sepet = useSelector((state) => state.sepet.urunler);
  const favoriler = useSelector((state) => state.favori.liste);

  // toplam ürün sayımız
  const sepetSayisi = sepet.reduce((toplam, u) => toplam + u.adet, 0);

  const linkStili = ({ isActive }) =>
    isActive
      ? "text-orange-500 font-semibold"
      : "text-gray-700 hover:text-orange-500";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <span className="text-xl font-bold text-gray-800">Mini Mağaza</span>
        </Link>

        <div className="flex items-center gap-5">
          <NavLink to="/" className={linkStili} end>
            Ana Sayfa
          </NavLink>
          <NavLink to="/admin" className={linkStili}>
            Yönetim
          </NavLink>

          <NavLink to="/favoriler" className="relative">
            <span className="text-2xl">❤️</span>
            {favoriler.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {favoriler.length}
              </span>
            )}
          </NavLink>

          <NavLink to="/sepet" className="relative">
            <span className="text-2xl">🛒</span>
            {sepetSayisi > 0 && (
              <span className="absolute -top-1 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {sepetSayisi}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
