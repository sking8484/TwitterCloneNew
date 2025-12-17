import React from "react";
import { createBrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import Navbar from "../components/Navbar.jsx";
import CreateUserForm from "../components/CreateUser.jsx";
import Login from "../components/Login.jsx";
import { rootLoader, requireAuth } from "../loaders/loaders.js";
import Feed from "../components/Explore.jsx";
import User from "../components/User.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    loader: rootLoader,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "signup",
        element: <CreateUserForm />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        loader: requireAuth,
        id: "requireAuth",
        children: [
          {
            path: "feed",
            element: <Feed />,
          },
          {
            path: "users/:id",
            element: <User />,
          },
        ],
      },
    ],
  },
]);

export default router;
