import { configureStore } from "@reduxjs/toolkit";
import BlogReducer from "../features/blogSlice.js";

export const store = configureStore({
  reducer: {
    allBlogs : BlogReducer
  },
});
