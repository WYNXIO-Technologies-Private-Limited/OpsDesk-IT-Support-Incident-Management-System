
import API from "./api";

// CREATE TICKET
export const createTicket = async (data) => {
  const response = await API.post("/tickets", data);
  return response.data;
};

// GET ALL / USER TICKETS
export const getTickets = async (params = {}) => {
  const response = await API.get("/tickets", { params });
  return response.data;
};

// GET SINGLE TICKET
export const getTicketById = async (id) => {
  const response = await API.get(`/tickets/${id}`);
  return response.data;
};

// UPDATE TICKET STATUS
export const updateTicketStatus = async (
  id,
  data
) => {
  const response = await API.patch(
    `/tickets/${id}/status`,
    data
  );

  return response.data;
};
