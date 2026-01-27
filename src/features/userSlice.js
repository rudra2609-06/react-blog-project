import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiInstance from "../api/apiInstance";

export const postUserData = createAsyncThunk(
  "userSlice/postUserData",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await apiInstance.post("/users", userData);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.data);
    }
  }
);

export const getAllUserData = createAsyncThunk(
  "userSlice/getAllUserData",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiInstance.get("/users");
      return res.data;
    } catch (error) {
      return rejectWithValue(error.data);
    }
  }
);

export const verifyLoginData = createAsyncThunk(
  "userSlice/verifyLoginData",
  async (loginData, { rejectWithValue }) => {
    try {
      const res = await apiInstance.get(`/users?email=${loginData.email}`);
      if (res.data.length === 0) {
        return rejectWithValue("Invalid email or password");
      }
      const user = res.data[0];
      if (user.password !== loginData.password) {
        return rejectWithValue("Invalid Password");
      }
      return user;
    } catch (error) {
      return rejectWithValue(error.data);
    }
  }
);

export const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    userStatus: {
      isLoggedIn: false,
      isSignUp: false,
    },
    error: null,
  },
  reducers: {
    setSignUp: (state) => {
      state.userStatus.isSignUp = !state.userStatus.isSignUp;
    },
  },
  extraReducers: (builder) => {
    //get all user data
    builder.addCase(getAllUserData.fulfilled, (state, action) => {
      state.users = action.payload;
    });

    builder.addCase(verifyLoginData.fulfilled, (state, action) => {
      const { email } = action.payload;
      if (email) {
        state.userStatus.isLoggedIn = true;
        state.error = null;
      }
    });

    builder.addCase(verifyLoginData.rejected, (state, action) => {
      state.userStatus.isLoggedIn = false;
      state.error = action.payload;
    });
  },
});

export const { setSignUp } = userSlice.actions;
export default userSlice.reducer;
