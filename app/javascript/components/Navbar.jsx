import React from "react";
import { Link, Outlet, useLoaderData, useRevalidator } from "react-router-dom";
import { removeToken } from "../auth/auth";
function Navbar() {
  const revalidator = useRevalidator();

  function logout() {
    removeToken();
    revalidator.revalidate();
    return true;
  }

  const handleLinkClick = (event) => {
    revalidator.revalidate();
  };
  const { user } = useLoaderData();
  function navBarLinks() {
    if (user == null) {
      return (
        <div className="d-flex">
          <div>
            <Link onClick={handleLinkClick} to="/login" className="navbar-link">
              Log in
            </Link>
          </div>
          <div>
            <Link
              onClick={handleLinkClick}
              to="/signup"
              className="navbar-link"
            >
              Sign Up
            </Link>
          </div>
        </div>
      );
    } else {
      return (
        <div className="d-flex">
          <div>
            <Link onClick={handleLinkClick} to="/feed" className="navbar-link">
              Feed
            </Link>
          </div>
          <div>
            <Link to="/" className="navbar-link" onClick={logout}>
              Logout
            </Link>
          </div>
        </div>
      );
    }
  }
  return (
    <>
      <div className="custom-navbar">
        <div>
          <Link onClick={handleLinkClick} to="/" className="navbar-link">
            Home
          </Link>
        </div>
        {navBarLinks()}
      </div>
      <Outlet />
    </>
  );
}

export default Navbar;
