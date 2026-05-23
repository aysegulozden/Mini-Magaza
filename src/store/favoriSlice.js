import { createSlice } from "@reduxjs/toolkit";

const baslangicListesi = () => {
  try {
    const veri = localStorage.getItem("favoriler");
    return veri ? JSON.parse(veri) : [];
  } catch {
    return [];
  }
};

const favoriSlice = createSlice({
  name: "favori",
  initialState: {
    liste: baslangicListesi(),
  },
  reducers: {
    favoriDegistir: (state, action) => {
      const urun = action.payload;
      const varMi = state.liste.find((x) => x.id === urun.id);

      if (varMi) {
        state.liste = state.liste.filter((x) => x.id !== urun.id);
      } else {
        state.liste.push(urun);
      }
      localStorage.setItem("favoriler", JSON.stringify(state.liste));
    },
    favoriSil: (state, action) => {
      state.liste = state.liste.filter((x) => x.id !== action.payload);
      localStorage.setItem("favoriler", JSON.stringify(state.liste));
    },
  },
});

export const { favoriDegistir, favoriSil } = favoriSlice.actions;
export default favoriSlice.reducer;
