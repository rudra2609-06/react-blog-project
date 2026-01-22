import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddBlog from "./pages/AddBlog";
import Modal from "./components/Modal";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/addBlog" element={<AddBlog />} />
      <Route path="/modal" element={<Modal/>}/>
    </Routes>
  );
}

export default App;
