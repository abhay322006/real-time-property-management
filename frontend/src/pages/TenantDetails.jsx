// File: src/pages/TenantDetails.jsx
// Note: Backend controllers must handle 'properties' as JSON:
// e.g. in createTenant: properties: JSON.parse(req.body.properties||'[]'), leaseStart: new Date(req.body.leaseStart), leaseEnd: new Date(req.body.leaseEnd).
// Also use .populate("properties", "title address rentAmount status image") in getTenantById.
// Similarly adjust updateTenant and createTenant to parse `properties` and cast dates.

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  FaHome, FaTimes, FaBuilding, FaMapMarkerAlt,
  FaMoneyBillWave, FaShieldAlt, FaEdit,
  FaTrash, FaPhone, FaEnvelope, FaArrowLeft
} from "react-icons/fa";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import TenantModal from "../components/TenantModal";

import {
  getTenantById,
  updateTenant,
  deleteTenant,
} from "../services/tenantService";
import { getProperties } from "../services/propertyService";

export default function TenantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState(null);
  const [properties, setProperties] = useState([]); // all available properties
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Load tenant data and list of properties
  const loadTenant = async () => {
    try {
      const data = await getTenantById(id);
      setTenant(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tenant");
    } finally {
      setLoading(false);
    }
  };
  const loadProperties = async () => {
    try {
      const props = await getProperties();
      setProperties(props);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load properties");
    }
  };
  useEffect(() => {
    loadTenant();
    loadProperties();
  }, [id]);

  // Update Tenant (after modal Save)
  const handleUpdate = async (formData) => {
    try {
      await updateTenant(id, formData);
      toast.success("Tenant updated successfully");
      setShowModal(false);
      loadTenant();
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  // Delete Tenant
  const handleDelete = async () => {
    if (!window.confirm("Confirm delete this tenant?")) return;
    try {
      await deleteTenant(id);
      toast.success("Tenant deleted");
      navigate("/tenants");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  // Export PDF of tenant + properties
  const exportPDF = () => {
    if (!tenant) return;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`${tenant.name} - Tenant Details`, 14, 22);
    doc.setFontSize(12);
    // Table columns: Property, Address, Rent, Status
    const head = [["Property", "Address", "Rent", "Status"]];
    const body = (tenant.properties || []).map(p => [
      p.title || "",
      p.address || "",
      p.rentAmount ? `₹ ${p.rentAmount}` : "",
      p.status || ""
    ]);
    autoTable(doc, {
      startY: 30,
      headStyles: { fillColor: [30, 144, 255] },
      head: head,
      body: body
    });
    doc.save(`${tenant.name || "tenant"}.pdf`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p>Loading tenant details...</p>
      </div>
    );
  }
  if (!tenant) {
    return (
      <h2 className="text-2xl font-bold text-center">Tenant Not Found</h2>
    );
  }

  // Calculate derived stats
  const totalRent = (tenant.properties || []).reduce((sum, p) => sum + (p.rentAmount || 0), 0);
  const activeCount = (tenant.properties || []).filter(p => p.status === "occupied").length;
  const occupancy = tenant.properties?.length
    ? Math.round((activeCount / tenant.properties.length) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 p-6"
    >
      {/* Back button */}
      <div className="flex justify-between items-center">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </Button>
      </div>

      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl p-8 flex flex-col lg:flex-row justify-between gap-8"
      >
        <div className="flex flex-col lg:flex-row gap-6">
          <img
            src={
              tenant.photo ||
              "https://ui-avatars.com/api/?name=" + encodeURIComponent(tenant.name)
            }
            alt={tenant.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-xl"
          />
          <div className="flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl font-bold"
            >
              {tenant.name}
            </motion.h1>
            <p className="mt-2 text-lg opacity-90">Premium Tenant Profile</p>
            <div className="mt-5 space-y-2">
              <p>📧 {tenant.email}</p>
              <p>📞 {tenant.phone}</p>
              <p>🏠 {tenant.properties?.length || 0} Properties</p>
            </div>
          </div>
        </div>

        {/* Status Badge & Actions */}
        <div className="flex flex-col justify-between">
          <Badge
            text={tenant.status}
            color={tenant.status === "active" ? "green" : "red"}
          />
          <div className="grid grid-cols-2 gap-3 mt-5">
            <Button
              className="bg-blue-500 hover:bg-blue-600 flex items-center gap-2"
              onClick={() => setShowModal(true)}
            >
              <FaEdit /> Edit Tenant
            </Button>
            <Button
              className="bg-red-500 hover:bg-red-600 flex items-center gap-2"
              onClick={handleDelete}
            >
              <FaTrash /> Delete
            </Button>
            <a href={`mailto:${tenant.email}`}>
              <Button className="flex items-center gap-2">
                <FaEnvelope /> Email
              </Button>
            </a>
            <a href={`tel:${tenant.phone}`}>
              <Button variant="secondary" className="flex items-center gap-2">
                <FaPhone /> Call
              </Button>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <FaHome className="text-3xl text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Properties</p>
            <p className="text-xl font-bold">{tenant.properties?.length || 0}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <FaMoneyBillWave className="text-3xl text-green-600" />
          <div>
            <p className="text-sm text-gray-500">Total Rent</p>
            <p className="text-xl font-bold">₹ {totalRent}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <FaShieldAlt className="text-3xl text-indigo-600" />
          <div>
            <p className="text-sm text-gray-500">Leases Active</p>
            <p className="text-xl font-bold">{activeCount}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <FaBuilding className="text-3xl text-purple-600" />
          <div>
            <p className="text-sm text-gray-500">Occupancy</p>
            <p className="text-xl font-bold">{occupancy}%</p>
          </div>
        </Card>
      </div>

      {/* Assigned Properties */}
      <Card>
        <h2 className="text-3xl font-bold flex items-center gap-3 mb-6">
          <FaHome className="text-blue-600" /> Assigned Properties
        </h2>
        {(tenant.properties && tenant.properties.length > 0) ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenant.properties.map((property) => (
              <Card key={property._id} className="group p-0 overflow-hidden relative">
                <img
                  src={property.image}
                  alt={property.title}
                  onClick={() => { setSelectedProperty(property); setShowImage(true); }}
                  className="w-full h-48 object-cover cursor-pointer transition-opacity group-hover:opacity-75"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold">{property.title}</h3>
                  <p className="flex items-center text-gray-700">
                    <FaMapMarkerAlt className="mr-1" /> {property.address}
                  </p>
                  <p className="text-green-600 font-semibold mt-2">₹ {property.rentAmount}</p>
                  <Badge
                    text={property.status}
                    color={property.status === "available" ? "green" : "red"}
                    className="mt-2"
                  />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No properties assigned.</p>
        )}
      </Card>

      {/* Fullscreen Image Preview */}
      {showImage && selectedProperty && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/75 flex justify-center items-center z-50"
          onClick={() => setShowImage(false)}
        >
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="max-w-3xl">
            <div className="flex justify-end mb-2">
              <button onClick={() => setShowImage(false)}>
                <FaTimes className="text-white text-2xl" />
              </button>
            </div>
            <img
              src={selectedProperty.image}
              alt={selectedProperty.title}
              className="w-full h-full object-contain rounded-xl shadow-2xl"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <Button variant="secondary" onClick={() => setShowModal(true)}>
          Update Tenant
        </Button>
        <Button onClick={exportPDF}>Download PDF</Button>
      </div>

      {/* Edit Tenant Modal */}
      {showModal && (
        <TenantModal
          tenant={tenant}
          properties={properties}
          onClose={() => setShowModal(false)}
          onSave={handleUpdate}
        />
      )}
    </motion.div>
  );
}
