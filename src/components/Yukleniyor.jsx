function Yukleniyor({ mesaj = "Yükleniyor..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600">{mesaj}</p>
    </div>
  );
}

export default Yukleniyor;
