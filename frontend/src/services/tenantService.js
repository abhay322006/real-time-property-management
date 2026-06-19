import api from "./api";


// Get All Tenants
export const getTenants = async () => {

  const response = await api.get("/tenants");

  return response.data;

};


// Create Tenant
export const createTenant = async (data) => {

  const response = await api.post(
    "/tenants",
    data,
    {
      headers:{
        "Content-Type":"multipart/form-data"
      }
    }
  );

  return response.data;

};


// Update Tenant
export const updateTenant = async(id,data)=>{

 const response = await api.put(
   `/tenants/${id}`,
   data,
   {
    headers:{
      "Content-Type":"multipart/form-data"
    }
   }
 );

 return response.data;

};


// Delete Tenant

export const deleteTenant = async(id)=>{

 const response = await api.delete(
   `/tenants/${id}`
 );

 return response.data;

};


export const getTenantById = async(id)=>{

 const response = await api.get(
   `/tenants/${id}`
 );

 return response.data;

};