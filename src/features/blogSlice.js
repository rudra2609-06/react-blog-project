import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiInstance from "../api/apiInstance";

export const addBlog = createAsyncThunk(
  "blogSlice/addBlog",
  async (blogData, { rejectWithValue }) => {
    try {
      let response = await apiInstance.post("/blogs", blogData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || "could not post blog");
    }
  }
);

export const deleteBlog = createAsyncThunk(
  "blogSlice/deleteBlog",
  async (id, { rejectWithValue }) => {
    try {
      const res = await apiInstance.delete(`/blogs/${id}`);
      return res.data.id;
    } catch (error) {
      return rejectWithValue(error.data || "could not delete data");
    }
  }
);

export const getBlogs = createAsyncThunk(
  "blogSlice/getBlogs",
  async (_, { rejectWithValue }) => {
    try {
      let res = await apiInstance.get("/blogs");
      return res.data;
    } catch (error) {
      return rejectWithValue(error.data || "could not fetch data");
    }
  }
);

export const editBlogs = createAsyncThunk(
  "blogSlice/editBlogs",
  async (blog, { rejectWithValue }) => {
    try {
      const res = await apiInstance.patch(`/blogs/${blog.id}`, blog);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.data || "could not update data");
    }
  }
);

export const likeBlogs = createAsyncThunk(
  "blogSlice/likeBlogs",
  async ({ id, like }, { rejectWithValue }) => {
    try {
      const newLikeStatus = !like;
      await apiInstance.patch(`/blogs/${id}`, { like: !like });
      return { id, like: newLikeStatus };
    } catch (error) {
      return rejectWithValue(error.data || "cannot like blog");
    }
  }
);

export const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogs: [],
    searchResults: {
      filteredBlogs: [],
      isSearching: false,
    },
    error: {},
  },
  reducers: {
    searchBlogs: (state, action) => {
      const query = action.payload.toLowerCase();
      state.searchResults.filteredBlogs = state.blogs.filter((blog) =>
        blog.blogTitle.toLowerCase().includes(query.toLowerCase())
      );
      state.searchResults.isSearching = true;
    },
    clearSearch: (state) => {
      state.searchResults.filteredBlogs = [];
      state.searchResults.isSearching = false;
    },
    validateBlogs: (state, action) => {
      state.error = {};
      const requiredFields = ["blogTitle", "blogDescription", "blogCategory"];
      requiredFields.forEach((field) => {
        if (!action.payload[requiredFields]) {
          state.error[field] = `Required ${field}`;
        }
      });
    },
  },
  extraReducers: function (builder) {
    builder.addCase(addBlog.fulfilled, (state, action) => {
      state.blogs.push(action.payload);
      state.error = {};
    });

    builder.addCase(getBlogs.fulfilled, (state, action) => {
      state.blogs = action.payload;
    });

    builder.addCase(deleteBlog.fulfilled, (state, action) => {
      state.blogs = state.blogs.filter((val) => val.id !== action.payload);
    });
    builder.addCase(editBlogs.fulfilled, (state, action) => {
      const { id } = action.payload;
      const index = state.blogs.findIndex((blog) => blog.id === id);
      if (index == -1) return;
      state.blogs[index] = action.payload;
    });

    builder.addCase(likeBlogs.fulfilled, (state, action) => {
      const { id, like } = action.payload;
      state.blogs = state.blogs.map((blog) => {
        if (blog.id === id) {
          blog.like = like;
        }
        return blog;
      });
    });
  },
});

export default blogSlice.reducer;
export const { searchBlogs, clearSearch, validateBlogs } = blogSlice.actions;
