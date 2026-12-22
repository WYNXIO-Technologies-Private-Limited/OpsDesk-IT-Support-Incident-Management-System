import API from "./api";

export const getMyTickets = async ({ status, page = 1, limit = 10 } = {}) => {
  const response = await API.get("/tickets/my", {
    params: { ...(status ? { status } : {}), page, limit },
  });
  return response.data;
};

export const getTicketById = async (id) => {
  const response = await API.get(`/tickets/${encodeURIComponent(id)}`);
  return response.data;
};
