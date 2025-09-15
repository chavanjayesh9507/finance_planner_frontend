import axios from "axios";

const API_BASE = "http://localhost:8000"; // your FastAPI backend URL

export const signup = async (name, email, password) => {
  return axios.post(`${API_BASE}/signup`, { name, email, password });
};

export const login = async (email, password) => {
  return axios.post(`${API_BASE}/login`, { email, password });
};

export const logout = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.post(
      "http://localhost:8000/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      }
    );
    console.log(res.data.message);
    localStorage.removeItem("token");
  } catch (error) {
    console.error("Logout failed", error);
  }
};