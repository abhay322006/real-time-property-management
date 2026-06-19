import axios from "axios";
const API_URL = "http://localhost:5000/api/amenities";

export const getAmenities = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
// Get All


// Create
export const createAmenity = async (data) => {
  const res = await api.post("/amenities", data);
  return res.data;
};

// Update
export const updateAmenity = async (id, data) => {
  const res = await api.put(`/amenities/${id}`, data);
  return res.data;
};

// Delete
export const deleteAmenity = async (id) => {
  const res = await api.delete(`/amenities/${id}`);
  return res.data;
};