import { redirect } from "react-router-dom";
import { getToken, getUserFromToken, removeToken } from "../auth/auth.js";

// ✅ ROOT LOADER
// Runs for ALL routes
// Doesn't redirect - just provides auth status
export async function rootLoader() {
  console.log("ROOT LOADER CALLED");
  const token = getToken();

  if (!token) {
    // No token - user not logged in
    return { user: null, token: null };
  }

  const user = getUserFromToken(token);

  if (!user) {
    // Token invalid/expired - clean up
    removeToken();
    return { user: null, token: null };
  }

  // Valid token - return user data
  return {
    user, // { userId, email, name, role }
    token, // JWT string
  };
}

// ✅ PROTECTED LOADER
// Requires user to be logged in
// Redirects to /login if not authenticated
export async function requireAuth() {
  const token = getToken();

  // No token? Redirect to login
  if (!token) {
    throw redirect("/login");
  }

  const user = getUserFromToken(token);

  // Invalid/expired token? Clean up and redirect
  if (!user) {
    removeToken();
    throw redirect("/login");
  }

  // Valid - return data
  return {
    user,
    token,
    userId: user.userId, // Convenience
    role: user.role, // Convenience
  };
}
