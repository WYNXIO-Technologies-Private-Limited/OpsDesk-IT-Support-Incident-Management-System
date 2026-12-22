
import API from "./api";

// USER DASHBOARD
export const getUserDashboard = async () => {
  const response = await API.get("/dashboard/user");
  return response.data;
};

// ADMIN DASHBOARD
export const getAdminDashboard = async () => {
  const response = await API.get("/dashboard/admin");
  return response.data;
};
