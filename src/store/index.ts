import { configureStore } from "@reduxjs/toolkit";
import priceReducer from "@/features/tokens/store/price.slice";

export const store = configureStore({
  reducer: {
    prices: priceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
