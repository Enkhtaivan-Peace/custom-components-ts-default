import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import uiStore from "common/ui/uiStore";
import cookieStore from "common/cookie/cookieStore";
import counterReducer from "./counter/counterSlice";
import productReducer from "./product/productSlice";
import sidebarReducer from "./sidebar/sidebarSlice";
import storageStore from "common/storage/storageStore";
export const store = configureStore({
  reducer: {
    sidebar: sidebarReducer,
    ui: uiStore,
    cookies: cookieStore,
    storage: storageStore,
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
