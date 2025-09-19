import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  username: string;
  password: string;
  email: string;
  isLoggedIn: boolean;
  devUrl: string;
  token: string;
}

const initialState: AppState = {
  username: "",
  password: "",
  email: "",
  isLoggedIn: false,
  devUrl: "http://localhost:5000/",
  token: "",
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
    setIsLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    clearSignUpForm: (state) => {
      state.username = "";
      state.password = "";
      state.email = "";
    },
  },
});

export const {
  setUsername,
  setPassword,
  clearSignUpForm,
  setEmail,
  setIsLoggedIn,
  setToken,
} = appSlice.actions;
export default appSlice.reducer;
