# Mini Mağaza

React öğrenme sürecimde yaptığım küçük bir e-ticaret uygulaması. Ürünleri listeleme, filtreleme, sepete ekleme, favorilere ekleme ve admin panelinden ürün yönetimi (ekle/güncelle/sil) yapılabiliyor.

## Kullanılan Teknolojiler

- **React 18** (Vite ile kuruldu)
- **React Router** - Sayfa yönlendirmeleri için
- **Redux Toolkit** - Sepet ve favori state yönetimi
- **Axios** - HTTP istekleri (CRUD işlemleri)
- **Tailwind CSS** - Stil
- **JSON Server** - Sahte REST API

## Özellikler

- Ürün listeleme (kart yapısı ile)
- Ürün arama (canlı arama)
- Kategori filtresi
- Fiyat / isme göre sıralama
- Ürün detay sayfası
- Sepete ekle / çıkar, adet değiştir
- Favorilere ekle (kalp ikonu)
- Sepet ve favori bilgileri `localStorage`'da tutuluyor (sayfa yenilense de kaybolmaz)
- Admin paneli: ürün ekleme, düzenleme ve silme (REST API üzerinden)
- 500 ₺ üzeri kargo bedava
- Stokta olmayan ürünler için uyarı

## Kurulum

```bash
npm install
```

## Çalıştırma

İki ayrı terminal açmanız gerekiyor:

**1. Terminal - JSON Server (Backend):**
```bash
npm run server
```
> JSON Server `http://localhost:3001` üzerinde çalışacak.

**2. Terminal - React (Frontend):**
```bash
npm run dev
```
> Uygulama `http://localhost:5173` üzerinde açılacak.

## Klasör Yapısı

```
src/
├── api/
│   └── axios.js          # Axios konfigürasyonu
├── components/
│   ├── Navbar.jsx
│   ├── UrunKart.jsx
│   └── Yukleniyor.jsx
├── pages/
│   ├── AnaSayfa.jsx
│   ├── UrunDetay.jsx
│   ├── Sepet.jsx
│   ├── Favoriler.jsx
│   └── Admin.jsx
├── store/
│   ├── store.js
│   ├── sepetSlice.js
│   └── favoriSlice.js
├── App.jsx
└── main.jsx
```

## Notlar

- Bu proje öğrenme amaçlıdır, gerçek bir ödeme entegrasyonu yoktur.
- Backend için JSON Server kullanıldığı için veriler `db.json` dosyasında tutulmaktadır.
- Resimler [Unsplash](https://unsplash.com) üzerinden alınmıştır.
