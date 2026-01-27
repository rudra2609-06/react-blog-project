import React from "react";
import { useSelector } from "react-redux";
import Login from "../components/Login.jsx";
import Signup from "../components/SignUp.jsx";
import { Navigate } from "react-router-dom";

const UserAuth = ({ children }) => {
  const userStatus = useSelector((state) => state.allUserData.userStatus);
  if (!userStatus.isLoggedIn) {
    return <Navigate to="/login" replace/>;
  }
  return children;
};

export default UserAuth;
