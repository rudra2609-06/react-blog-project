import { useState } from "react";
import { motion } from "framer-motion";
import { XIcon } from "lucide-react";
import { useDispatch } from "react-redux";
import { editBlogs } from "../features/blogSlice";

function Modal({ data, onClose }) {
  const [blog, setBlog] = useState({
    blogTitle: data?.blogTitle || "",
    blogCategory: data?.blogCategory || "",
    blogDescription: data?.blogDescription || "",
  });

  const dispatch = useDispatch();

  function handleChange(e) {
    const { name, value } = e.target;
    setBlog((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(editBlogs({ id: data.id, ...blog }));
    onClose();
  }
  return (
    <motion.div
      className="w-full max-w-lg bg-[#0f0f0f] p-6 rounded-2xl shadow-2xl border border-[#1f1f1f] z-50  fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <h2 className="text-white font-bold text-xl mb-6 text-center">
        Update Blog
      </h2>

      <span
        onClick={onClose}
        className="text-white transition-colors hover:text-red-500 absolute top-7 end-8 cursor-pointer"
      >
        <XIcon />
      </span>

      <form method="post" className="relative" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          {/* Blog Title */}
          <div className="flex flex-col gap-2">
            <label htmlFor="blogTitle" className="text-gray-300 font-medium">
              Blog Title
            </label>
            <input
              type="text"
              name="blogTitle"
              id="blogTitle"
              onChange={handleChange}
              value={blog.blogTitle || ""}
              className="p-3 rounded-xl bg-[#1f1f1f] text-white outline-none focus:ring-2 focus:ring-[#3b82f6]"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="blogDescription"
              className="text-gray-300 font-medium"
            >
              Description
            </label>
            <textarea
              name="blogDescription"
              id="blogDescription"
              rows="5"
              onChange={handleChange}
              value={blog.blogDescription || ""}
              className="p-3 rounded-xl bg-[#1f1f1f] text-white outline-none focus:ring-2 focus:ring-[#3b82f6]"
            />
          </div>

          {/* Cover Image */}
          {/* <div className="flex flex-col gap-2">
            <label htmlFor="blogImg" className="text-gray-300 font-medium">
              Cover Image
            </label>
            <input
              ref={clearImgRef}
              type="file"
              id="blogImg"
              accept="image/*"
                const file = e.target.files[0];
                if (file) {
                  setCoverImage(file);
                  handleFileReading(file);
                }
              }}
              className="p-3 rounded-xl bg-[#1f1f1f] text-white
          file:mr-4 file:py-2 file:px-4
          file:rounded-lg file:border-0
          file:bg-[#3b82f6] file:text-white
          hover:file:bg-[#2563eb]"
            />

            {coverImage && (
              <img
                src={readFile}
                alt="preview"
                className="w-20 h-20 rounded-lg object-cover mt-2"
              />
            )}
          </div> */}

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label htmlFor="blogCategory" className="text-gray-300 font-medium">
              Category
            </label>
            <select
              name="blogCategory"
              id="blogCategory"
              onChange={handleChange}
              value={blog.blogCategory || ""}
              className="p-3 rounded-xl bg-[#1f1f1f] text-white outline-none focus:ring-2 focus:ring-[#3b82f6]"
            >
              <option value="" disabled>
                Select a category
              </option>
              <option value="Technology">Technology</option>
              <option value="Business And Marketing">
                Business And Marketing
              </option>
              <option value="Political And Civil Administration">
                Political And Civil Administration
              </option>
              <option value="Health And Wellness">Health And Wellness</option>
              <option value="Education And Learning">
                Education And Learning
              </option>
              <option value="Lifestyle And Travel">Lifestyle And Travel</option>
              <option value="Science And Innovation">
                Science And Innovation
              </option>
              <option value="Entertainment And Media">
                Entertainment And Media
              </option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-4 p-3 bg-[#3b82f6] text-white rounded-xl font-medium
          hover:bg-[#2563eb] transition-all"
          >
            Edit Blog
          </button>
        </div>
      </form>
    </motion.div>
  );
}

export default Modal;
