import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getAllUserData } from "../features/userSlice";

function PublicRoutes({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUserData());
  }, [dispatch]);
  const isLoggedIn = useSelector(
    (state) => state.allUserData.userStatus.isLoggedIn
  );

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PublicRoutes;
