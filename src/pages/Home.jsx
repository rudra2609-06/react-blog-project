import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assests/logo.png";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Plus, Search, UserIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearSearch,
  deleteBlog,
  getBlogs,
  likeBlogs,
  searchBlogs,
} from "../features/blogSlice";
import Modal from "../components/Modal";

const MotionNavLink = motion.create(NavLink);
function Home() {
  const [modalDetails, setModalDetails] = useState({
    isOpen: false,
    blogToEdit: {},
  });
  const dispatch = useDispatch();
  let { blogs, searchResults } = useSelector((state) => state.allBlogs);

  const displayBlogs = searchResults.isSearching
    ? searchResults.filteredBlogs
    : blogs;

  useEffect(() => {
    dispatch(getBlogs());
  }, [dispatch]);

  function handleEdit(blog) {
    setModalDetails((prev) => ({ ...prev, isOpen: true, blogToEdit: blog }));
  }

  function handleCloseModal() {
    setModalDetails((prev) => ({ ...prev, isOpen: false }));
  }

  function handleSearch(e) {
    const searchedQuery = e.target.value;
    if (searchedQuery.trim() !== "") {
      dispatch(searchBlogs(searchedQuery));
    } else {
      dispatch(clearSearch());
    }
  }

  return (
    <section className="home bg-[#0a0a0a] min-h-screen">
      <div
        className={`w-full max-w-7xl px-3 mx-auto transition-all duration-300 ${
          modalDetails.isOpen ? "blur-sm" : ""
        }`}
      >
        <div className="header flex items-center justify-between py-4">
          <NavLink to="/">
            <img src={Logo} alt="blogorena-logo" className="w-20 h-20" />
          </NavLink>
          <div className="searchField relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              onChange={handleSearch}
              type="search"
              name="search-blog"
              id="searchBlog"
              placeholder="Search articles, topics..."
              className="py-3 pl-11 pr-4 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-500 w-full min-w-sm outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
            />
          </div>
          <div className="userDetails flex items-center gap-3">
            <MotionNavLink
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", duration: 0.1 }}
              to="/addBlog"
              className="bg-[#3b82f6] hover:bg-[#2563eb] py-3 pl-12 pr-6 rounded-xl text-white relative inline-block transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" />
              <button type="button" className="cursor-pointer font-medium">
                Start Blog
              </button>
            </MotionNavLink>
          </div>
        </div>

        <div className="body mt-8 flex flex-col justify-center items-center gap-3">
          {searchResults.isSearching &&
          searchResults.filteredBlogs.length === 0 ? (
            <div className="mt-5">
              <p className="text-red-500">No Results found</p>
            </div>
          ) : (
            displayBlogs.map((blog) => {
              const { id, blogTitle, blogDescription, blogCategory, like } =
                blog;
              return (
                <div
                  className="w-full max-w-md bg-linear-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl overflow-hidden shadow-2xl border border-[#0f3460] hover:border-[#3b82f6] transition-all duration-300 hover:shadow-[#3b82f6]/20 cursor-pointer"
                  key={id}
                >
                  <div className="relative h-56 bg-linear-to-br from-[#0f3460] via-[#16213e] to-[#0a0a0a] overflow-hidden group">
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                    <img
                      src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80"
                      alt="Blog featured"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-[#3b82f6] text-white text-xs font-semibold rounded-full shadow-lg backdrop-blur-sm">
                        {blogCategory}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Title */}
                    <h3 className="text-white text-xl font-bold mb-3 leading-tight hover:text-[#3b82f6] transition-colors cursor-pointer">
                      {blogTitle}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                      {blogDescription}
                    </p>

                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#1f1f1f]">
                      {/* Like */}
                      <motion.button
                        onClick={() => dispatch(likeBlogs({ id, like: like }))}
                        whileTap={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors group cursor-pointer"
                      >
                        <Heart
                          className={`w-5 h-5 ${like ? "fill-red-500" : ""} `}
                        />
                        {/* <span className="text-sm font-medium">{likeCount[id]? '1' : '0'}</span> */}
                      </motion.button>

                      {/* Edit & Delete */}
                      <div className="flex items-center gap-3">
                        <button
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg
                      bg-[#1f1f1f] text-[#3b82f6] hover:bg-[#3b82f6]/20
                      transition-all text-sm font-medium cursor-pointer"
                          onClick={() => handleEdit(blog)}
                        >
                          Edit
                        </button>

                        <button
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg
                        bg-[#1f1f1f] text-red-500 hover:bg-red-500/20
                        transition-all text-sm font-medium cursor-pointer"
                          onClick={() => dispatch(deleteBlog(id))}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <AnimatePresence>
        {modalDetails.isOpen && (
          <Modal
            key={modalDetails.blogToEdit.id}
            data={modalDetails.blogToEdit}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Home;
