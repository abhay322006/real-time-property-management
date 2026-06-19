import api from "../api/api";

// Get All Properties
export const getProperties = async () => {
  const response = await api.get("/properties");
  return response.data;
};

// Create Property
export const createProperty = async (formData) => {
  const response = await api.post(
    "/properties",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Update Property
export const updateProperty = async (
  id,
  formData
) => {
  const response = await api.put(
    `/properties/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Delete Property
export const deleteProperty = async (id) => {
  const response = await api.delete(`/properties/${id}`);
  return response.data;
};

export const getPropertyById = async (id) => {
  const response = await api.get(`/properties/${id}`);
  return response.data;
};

