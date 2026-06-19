import { getProperties } from "../services/propertyService";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  getTenants,
  createTenant,
  updateTenant,
  deleteTenant,
} from "../services/tenantService";

import TenantModal from "../components/TenantModal";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Loader from "../components/ui/Loader";
import SearchFilter from "../components/ui/SearchFilter";
import StatsCard from "../components/ui/StatsCard";
import EmptyState from "../components/ui/EmptyState";
import DeleteModal from "../components/ui/DeleteModal";

export default function Tenants() {

  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [selectedTenant, setSelectedTenant] = useState(null);

  const [deleteId, setDeleteId] = useState(null);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");
    useEffect(() => {
  loadTenants();
  loadProperties();
}, []);
  const loadTenants = async () => {

  try {

    const data = await getTenants();

    console.log("TENANTS:", data);


    setTenants(
      Array.isArray(data)
      ? data
      : data.tenants || []
    );


  } catch(error) {

    console.log(error);

    toast.error("Failed to load tenants");

  } finally {

    setLoading(false);

  }

};
    const handleAddTenant = async (formData) => {

    try {

      await createTenant(formData);

      toast.success("Tenant added successfully");

      setShowModal(false);

      loadTenants();

    } catch (error) {

  console.log(error);

  console.log(error.response);

  console.log(error.response?.data);

  toast.error(
    error.response?.data?.message || "Failed to Add Tenant"
  );

}

  };

  const handleUpdateTenant = async (formData) => {

    try {

      await updateTenant(
        selectedTenant._id,
        formData
      );

      toast.success("Tenant updated successfully");

      setSelectedTenant(null);

      setShowModal(false);

      loadTenants();

    } catch (error) {

      console.log(error);

      toast.error("Update failed");

    }

  };
  const handleDelete = async () => {

    try {

      await deleteTenant(deleteId);

      toast.success("Tenant deleted successfully");

      setDeleteId(null);

      loadTenants();

    } catch (error) {

      console.log(error);

      toast.error("Delete failed");

    }

  };

  const loadProperties = async () => {
  try {
    const data = await getProperties();
    setProperties(data);
  } catch (error) {
    console.log(error);
  }
};
    const filteredTenants = useMemo(() => {

  return tenants.filter((tenant) => {

    const matchesSearch =
      tenant.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      tenant.email
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "" ||
      tenant.status === status;

    return matchesSearch && matchesStatus;

  });

}, [tenants, search, status]);

  if (loading) {
  return <Loader />;
}

return (

    <div className="space-y-6">
        <div className="flex justify-between items-center">

  <div>

    <h1 className="text-4xl font-bold text-gray-800">
      Tenant Management
    </h1>

    <p className="text-gray-500 mt-2">
      Manage all tenants of your properties.
    </p>

  </div>

  <Button
    className="flex items-center gap-2"
    onClick={() => {
      setSelectedTenant(null);
      setShowModal(true);
    }}
  >
    <FaPlus />
    Add Tenant
  </Button>

</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-5">

  <StatsCard
    title="Total Tenants"
    value={tenants.length}
    color="text-blue-600"
  />

  <StatsCard
    title="Active"
    value={
      tenants.filter(
        (tenant) => tenant.status === "active"
      ).length
    }
    color="text-green-600"
  />

  <StatsCard
    title="Inactive"
    value={
      tenants.filter(
        (tenant) => tenant.status === "inactive"
      ).length
    }
    color="text-red-600"
  />

</div>
  <SearchFilter
  search={search}
  setSearch={setSearch}
  status={status}
  setStatus={setStatus}
/>

<Card className="overflow-hidden p-0">

  <table className="w-full">

    <thead className="bg-gray-100">

      <tr>

        <th className="p-4 text-left">Name</th>
        <th className="p-4 text-left">Email</th>
        <th className="p-4 text-left">Phone</th>
        <th className="p-4 text-left">Property</th>
        <th className="p-4 text-left">Rent</th>
        <th className="p-4 text-left">Status</th>
        <th className="p-4 text-center">Actions</th>

      </tr>

    </thead>

    <tbody>

      {filteredTenants.length === 0 ? (

        <tr>

          <td colSpan="7">
            <EmptyState />
          </td>

        </tr>

      ) : (

        filteredTenants.map((tenant) => (

          <tr
            key={tenant._id}
            onClick={() => navigate(`/tenants/${tenant._id}`)}
            className="border-t hover:bg-gray-50 transition cursor-pointer"
          >

            <td className="p-4 font-semibold">
              {tenant.name}
            </td>

            <td className="p-4">
              {tenant.email}
            </td>

            <td className="p-4">
              {tenant.phone}
            </td>

            <td className="p-4">
  {tenant.properties?.length    ? tenant.properties        .map((p) => p.title)        .join(", ")    : "Not Assigned"}
            </td>

            <td className="p-4">
              ₹{tenant.rent}
            </td>

            <td className="p-4">

              <Badge
                text={tenant.status}
                color={
                  tenant.status === "active"
                    ? "green"
                    : "red"
                }
              />

            </td>

            <td className="p-4">

              <div className="flex justify-center gap-2">

                <Button
                  variant="secondary"
                  className="p-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTenant(tenant);
                    setShowModal(true);
                  }}
                >
                  <FaEdit />
                </Button>

                <Button
                  variant="danger"
                  className="p-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteId(tenant._id);
                  }}
                >
                  <FaTrash />
                </Button>

              </div>

            </td>

          </tr>

        ))

      )}

    </tbody>

  </table>

</Card>

{showModal && (
  <TenantModal
    tenant={selectedTenant}
    properties={properties}
    onClose={() => {
      setShowModal(false);
      setSelectedTenant(null);
    }}
    onSave={
      selectedTenant
        ? handleUpdateTenant
        : handleAddTenant
    }
/>
)}

<DeleteModal
  open={deleteId !== null}
  onClose={() => setDeleteId(null)}
  onConfirm={handleDelete}
/>

</div>
);
}
