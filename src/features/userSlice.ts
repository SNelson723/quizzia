import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserResp = {
  email: string;
  first_name: string;
  full_name: string;
  id: number;
  last_name: string;
  picture: string;
  username: string;
};

interface UserState {
  email: string;
  first_name: string;
  last_name: string;
  userId: number;
  pictureUrl: string;
  username: string;
  fullName: string;
}

const initialState: UserState = {
  email: "",
  first_name: "",
  last_name: "",
  userId: 0,
  pictureUrl: "",
  username: "",
  fullName: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    setFirstName: (state, action: PayloadAction<string>) => {
      state.first_name = action.payload;
    },
    setLastName: (state, action: PayloadAction<string>) => {
      state.last_name = action.payload;
    },
    setUserId: (state, action: PayloadAction<number>) => {
      state.userId = action.payload;
    },
    setPictureUrl: (state, action: PayloadAction<string>) => {
      state.pictureUrl = action.payload;
    },
    setUsersName: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    setUserFullName: (state, action: PayloadAction<string>) => {
      state.fullName = action.payload;
    },
    clearUser: (state) => {
      state.email = "";
      state.first_name = "";
      state.last_name = "";
      state.userId = 0;
      state.pictureUrl = "";
      state.username = "";
      state.fullName = "";
    },
  },
});

export const {
  setUserEmail,
  setFirstName,
  setLastName,
  setUserId,
  setPictureUrl,
  setUsersName,
  setUserFullName,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;
