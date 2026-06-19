import api from "./api";


// Get Requests

export const getRequests = async()=>{

const response = await api.get("/maintenance");

return response.data;

};


// Create

export const createRequest = async(data)=>{

const response = await api.post(
"/maintenance",
data
);

return response.data;

};


// Update

export const updateRequestStatus = async(id,data)=>{

const response = await api.put(
`/maintenance/${id}`,
data
);

return response.data;

};


// Delete

export const deleteRequest = async(id)=>{

const response = await api.delete(
`/maintenance/${id}`
);

return response.data;

};