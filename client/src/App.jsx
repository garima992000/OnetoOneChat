import React, { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { Routes } from "./Routes/Routes";
import { ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { restoreSession } from "./Store/Slice/authSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userName = localStorage.getItem("loggedInUser");
    const userId = localStorage.getItem("userId");
    if (token && userName) {
      dispatch(
        restoreSession({
          jwtToken: token,
          userName: userName,
          userId
        })
      );
    }
  }, [dispatch]);

  return (
    <>
      <RouterProvider router={Routes} />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
};

export default App;
