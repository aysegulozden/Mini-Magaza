import { configureStore } from "@reduxjs/toolkit";
import sepetReducer from "./sepetSlice";
import favoriReducer from "./favoriSlice";

export const store = configureStore({
  reducer: {
    sepet: sepetReducer,
    favori: favoriReducer,
  },
});
