import { configureStore } from "@reduxjs/toolkit";
import BlogReducer from "../features/blogSlice.js";
import UserReducer from "../features/userSlice.js";

export const store = configureStore({
  reducer: {
    allBlogs: BlogReducer,
    allUserData: UserReducer,
  },
});
