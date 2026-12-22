
import API from "./api";

// REGISTER

export const registerUser = async (data) => {
  const response = await API.post(
    "/auth/register",
    data
  );

  return response.data;
};

// LOGIN

export const loginUser = async (data) => {
  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;
};

// GET CURRENT USER

export const getCurrentUser = async () => {
  const response = await API.get("/auth/me");

  return response.data;
};

// LOGOUT

export const logoutUser = async () => {
  const response = await API.post("/auth/logout");

  return response.data;
};

export default API;
