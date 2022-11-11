import { IAuthState, ILoginData, IResLogin } from "./_interface";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "redux/store";
import { getModel, postModel } from "common/axios/crud";

const initialAuthState: IAuthState = {
  success: false,
  token: null,
  message: null,
  user: null,
  status: "idle",
};

export const loginUser = createAsyncThunk(
  "auth/userLogin",
  async (loginUserData: ILoginData) => {
    try {
      const response = await postModel(
        "adminPanel/admins/login",
        loginUserData
      );
      return response;
    } catch (e: any) {
      // return e?.response?.data;
      throw new Error(e);
    }
  }
);

export const logoutUser = createAsyncThunk("auth/userLogout", async () => {
  try {
    const response = await getModel("adminPanel/admins/logout");
    return response;
  } catch (e: any) {
    throw new Error(e);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState,
  reducers: {
    setLoginUser(state, action: PayloadAction<IResLogin>) {
      state.user = action.payload.user;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "idle";
        state.success = action?.payload?.success;
        state.user = action?.payload?.user;
        state.token = action?.payload?.token;
        state.message = action?.payload?.message;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
      })
      .addCase(logoutUser.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.status = "idle";
        state.success = action.payload.success;
        state.token = null;
        state.message = action.payload.message;
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.status = "failed";
      });
  },
});

export const selectAuth = (state: RootState) => state.auth;
export const { setLoginUser } = authSlice.actions;
export default authSlice.reducer;
