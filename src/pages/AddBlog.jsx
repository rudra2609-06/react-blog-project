import React, { useState } from "react";
import logo from "../assests/logo.png";
import { NavLink } from "react-router-dom";
import { User2Icon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addBlog, validateBlogs } from "../features/blogSlice";

function AddBlog() {
  const [blogData, setBlogData] = useState({});
  const dispatch = useDispatch();
  const error = useSelector((state) => state.allBlogs.error);

  function handleBlogData(e) {
    const { name, value } = e.target;
    setBlogData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleBlogSubmit(e) {
    e.preventDefault();

    if (
      (!blogData.blogTitle?.trim() ||
        !blogData.blogDescription?.trim() ||
        !blogData.blogCategory) &&
      Object.keys(blogData).length !== 3
    ) {
      dispatch(validateBlogs(blogData));
      return;
    }
    dispatch(addBlog({ ...blogData, like: false }));
    setBlogData({});
  }

  console.log(error);

  return (
    <section className="addblog bg-[#0a0a0a] min-h-screen">
      <div className="max-w-310 mx-auto p-5">
        <div className="flex justify-between items-center">
          <NavLink to="/">
            <img src={logo} alt="blogorena-logo" className="w-20 h-20" />
          </NavLink>
          <NavLink>
            <User2Icon className="bg-white rounded-full w-8 h-8" />
          </NavLink>
        </div>
        <div className="mt-5 flex flex-col items-center justify-center">
          <h2 className="text-white font-bold text-2xl">Add Blog</h2>
          <div className="border border-[#111111] shadow-xl p-5 mt-8 rounded-md min-w-xl">
            <form method="post" onSubmit={handleBlogSubmit}>
              <div className="flex flex-col  gap-4">
                {/* Blog Title field */}
                <div className="blogTitle flex flex-col gap-3">
                  <label
                    htmlFor="blogTitle"
                    className="text-gray-300 font-medium"
                  >
                    Blog Title
                  </label>
                  <input
                    onChange={handleBlogData}
                    type="text"
                    value={blogData.blogTitle || ""}
                    name="blogTitle"
                    id="blogTitle"
                    className="p-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
                  />
                  {error.blogTitle && (
                    <small className="text-red-500">{error.blogTitle}</small>
                  )}
                </div>
                {/* Description */}
                <div className="blogDescription flex flex-col gap-4">
                  <label
                    htmlFor="blogDescription"
                    className="text-gray-300 font-medium"
                  >
                    Description
                  </label>
                  <textarea
                    name="blogDescription"
                    id="blogDescription"
                    onChange={handleBlogData}
                    value={blogData.blogDescription || ""}
                    placeholder="What is blog post about ?"
                    cols="8"
                    rows="5"
                    className="p-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
                  ></textarea>
                  {error.blogDescription && (
                    <small className="text-red-500">
                      {error.blogDescription}
                    </small>
                  )}
                </div>
                <div className="blogCategory flex flex-col gap-4">
                  <label htmlFor="blogCategory" className="text-white">
                    Category
                  </label>
                  <select
                    name="blogCategory"
                    id="blogCategory"
                    value={blogData.blogCategory || ""}
                    onChange={handleBlogData}
                    className="p-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all cursor-pointer"
                  >
                    <option
                      value=""
                      disabled
                      selected
                      className="text-gray-500"
                    >
                      Select a category
                    </option>
                    <option value="Technology">Technology</option>
                    <option value="Business And Marketing">
                      Business And Marketing
                    </option>
                    <option value="Political and Civil Administration">
                      Political And Civil Administration
                    </option>
                    <option value="Health And Wellness">
                      Health And Wellness
                    </option>
                    <option value="Education And Learning">
                      Education And Learning
                    </option>
                    <option value="Lifestyle And Travel">
                      Lifestyle And Travel
                    </option>
                    <option value="Science And Innovation">
                      Science And Innovation
                    </option>
                    <option value="Entertainment And Media">
                      Entertainment And Media
                    </option>
                  </select>
                  {error.blogCategory && (
                    <small className="text-red-500">{error.blogCategory}</small>
                  )}
                </div>
                <button
                  type="submit"
                  className="p-3 bg-[#3b82f6] text-white rounded-xl cursor-pointer hover:bg-blue-500"
                >
                  Add Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddBlog;
