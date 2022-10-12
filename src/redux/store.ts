import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import uiStore from "components/common/ui/uiStore";
import counterReducer from "./counter/counterSlice";
import productReducer from "./product/productSlice";
export const store = configureStore({
  reducer: {
    ui: uiStore,
    counter: counterReducer,
    productStore: productReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
