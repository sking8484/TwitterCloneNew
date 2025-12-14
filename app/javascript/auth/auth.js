import { useRevalidator } from "react-router-dom";

// Decode JWT token
function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch (error) {
    return null;
  }
}

// Check if token is expired
function isTokenExpired(token) {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp * 1000 < Date.now();
}

// Extract user data from token
export function getUserFromToken(token) {
  if (!token || isTokenExpired(token)) {
    return null;
  }

  const decoded = decodeToken(token);
  if (!decoded) return null;

  return {
    userId: decoded.userId,
    email: decoded.email,
    name: decoded.name,
    role: decoded.role,
  };
}

export function getToken() {
  return localStorage.getItem("authToken");
}

export function removeToken() {
  localStorage.removeItem("authToken");
}

export function logout() {
  const revalidator = useRevalidator();
  removeToken();
  revalidator.revalidate();
  return true;
}
