import { createSlice } from "@reduxjs/toolkit";

const baslangicDegeri = () => {
  try {
    const veri = localStorage.getItem("sepet");
    return veri ? JSON.parse(veri) : [];
  } catch {
    return [];
  }
};

const sepetSlice = createSlice({
  name: "sepet",
  initialState: {
    urunler: baslangicDegeri(),
  },
  reducers: {
    sepeteEkle: (state, action) => {
      const urun = action.payload;
      const mevcut = state.urunler.find((x) => x.id === urun.id);

      if (mevcut) {
        mevcut.adet += 1;
      } else {
        state.urunler.push({ ...urun, adet: 1 });
      }
      localStorage.setItem("sepet", JSON.stringify(state.urunler));
    },
    sepettenCikar: (state, action) => {
      state.urunler = state.urunler.filter((x) => x.id !== action.payload);
      localStorage.setItem("sepet", JSON.stringify(state.urunler));
    },
    adetArttir: (state, action) => {
      const urun = state.urunler.find((x) => x.id === action.payload);
      if (urun) urun.adet += 1;
      localStorage.setItem("sepet", JSON.stringify(state.urunler));
    },
    adetAzalt: (state, action) => {
      const urun = state.urunler.find((x) => x.id === action.payload);
      if (urun && urun.adet > 1) {
        urun.adet -= 1;
      }
      localStorage.setItem("sepet", JSON.stringify(state.urunler));
    },
    sepetiTemizle: (state) => {
      state.urunler = [];
      localStorage.removeItem("sepet");
    },
  },
});

export const {
  sepeteEkle,
  sepettenCikar,
  adetArttir,
  adetAzalt,
  sepetiTemizle,
} = sepetSlice.actions;

export default sepetSlice.reducer;
