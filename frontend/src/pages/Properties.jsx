import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";

import {
  getProperties,
  createProperty,
  deleteProperty,
  updateProperty,
} from "../services/propertyService";

import PropertyModal from "../components/PropertyModal";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Loader from "../components/ui/Loader";

import SearchFilter from "../components/ui/SearchFilter";
import StatsCard from "../components/ui/StatsCard";
import EmptyState from "../components/ui/EmptyState";
import DeleteModal from "../components/ui/DeleteModal";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [deleteId, setDeleteId] = useState(null);

  const [selectedProperty, setSelectedProperty] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const data = await getProperties();
      setProperties(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load properties");
    } finally {
      setLoading(false);
    }
  };

  const handleAddProperty = async (formData) => {
    try {
      await createProperty(formData);
      toast.success("Property created successfully");
      setShowModal(false);
      loadProperties();
    } catch (error) {
      console.log(error);
      toast.error("Failed to create property");
    }
  };

  const handleUpdateProperty = async (formData) => {
    try {
      await updateProperty(selectedProperty._id, formData);
      toast.success("Property updated successfully");
      setSelectedProperty(null);
      setShowModal(false);

      loadProperties();
    } catch (error) {
      console.log(error);
      toast.error("Update failed");
    }
  };

  const handleDelete = async () => {
  try {
    await deleteProperty(deleteId);

    toast.success("Property deleted successfully");

    setDeleteId(null);

    loadProperties();
  } catch (error) {
    console.log(error);
    toast.error("Delete failed");
  }
};

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        property.address
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "" || property.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [properties, search, status]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            Properties
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all rental properties.
          </p>

        </div>

        <Button
          onClick={() => {
            setSelectedProperty(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2"
        >
          <FaPlus />
          Add Property
        </Button>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <StatsCard
          title="Total Properties"
          value={properties.length}
          color="text-blue-600"
        />

        <StatsCard
          title="Available"
          value={
            properties.filter(
              (p) => p.status === "available"
            ).length
          }
          color="text-green-600"
        />

        <StatsCard
          title="Occupied"
          value={
            properties.filter(
              (p) => p.status === "occupied"
            ).length
          }
          color="text-red-600"
        />

      </div>

      {/* Search */}

      <SearchFilter
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {/* Table */}

      <Card className="overflow-hidden p-0">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4 text-left">
                Address
              </th>

              <th className="p-4 text-left">
                Rent
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredProperties.length === 0 ? (

              <tr>

                <td colSpan="6">

                  <EmptyState />

                </td>

              </tr>

            ) : (

              filteredProperties.map((property) => (

                <tr
  key={property._id}
  onClick={() => navigate(`/properties/${property._id}`)}
  className="border-t hover:bg-gray-50 transition cursor-pointer"
>

  <td className="p-4">

    {property.image ? (

      <img
        src={property.image}
        alt={property.title}
        className="w-24 h-16 rounded-lg object-cover border"
      />

    ) : (

      <div className="w-24 h-16 rounded-lg bg-gray-200 flex items-center justify-center text-xs text-gray-500">
        No Image
      </div>

    )}

  </td>

  <td className="p-4 font-semibold">
    {property.title}
  </td>

  <td className="p-4">
    {property.address}
  </td>

  <td className="p-4">
    ₹{property.rentAmount}
  </td>

  <td className="p-4">

    <Badge
      text={property.status}
      color={
        property.status === "available"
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

          setSelectedProperty(property);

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

          setDeleteId(property._id);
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

      {/* Add / Edit Property Modal */}

      {showModal && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => {
            setShowModal(false);
            setSelectedProperty(null);
          }}
          onSave={
            selectedProperty
              ? handleUpdateProperty
              : handleAddProperty
          }
        />
      )}

      {/* Delete Modal */}

      <DeleteModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />

    </div>
  );
}