import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "prices",
  initialState: {} as Record<string, number>,
  reducers: {
    updatePrice: (
      state,
      action: PayloadAction<{ id: string; price: number }>
    ) => {
      state[action.payload.id] = action.payload.price;
    },
  },
});

export const { updatePrice } = slice.actions;
export default slice.reducer;
