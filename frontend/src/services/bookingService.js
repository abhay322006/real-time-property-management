import API from "./api";

export const getBookings = async () => {
  const res = await API.get("/bookings");
  return res.data;
};
export const createBooking = async (data) => {
  const res = await API.post("/bookings", data);
  return res.data;
};


export const updateBooking = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};
export const deleteBooking = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};