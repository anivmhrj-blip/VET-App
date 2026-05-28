import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Function to register user
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/user/register`,
      userData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Registration error:", err);
    throw new Error(err.response?.data?.message || "Registration failed. Please try again later.");
  }
};

// Function to login user
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/user/login`,
      { email, password }  // Changed from 'pass' to 'password'
    );

    const data = response?.data;

    if (!data || !data._id) {
      throw new Error("Invalid credentials");
    }

    localStorage.setItem("userInfo", JSON.stringify(data));
    return data;

  } catch (error) {
    const message =
      error?.response?.data?.message || "Login failed. Please check your credentials and try again.";
    console.error("Login error:", message);
    throw new Error(message);
  }
};

// Check login status
export const isLoggedIn = () => {
  try {
    const userInfo = localStorage.getItem("userInfo");
    return userInfo ? JSON.parse(userInfo) : false;
  } catch (e) {
    console.error("Error reading userInfo from localStorage", e);
    return false;
  }
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("userInfo");
};

// Get all users
export const getUsers = async () => {
  try {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;
    
    const response = await axios.get(
      `${BASE_URL}/user/all-users`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Get users error:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch users");
  }
};