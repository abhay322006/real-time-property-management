import { useEffect, useState } from "react";
import Button from "./ui/Button";

export default function PropertyModal({
  property,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState({
    title: "",
    address: "",
    description: "",
    rentAmount: "",
    status: "available",

    bedrooms: 1,
    bathrooms: 1,
    area: "",
    parking: false,
    propertyType: "Apartment",

    image: null,
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title || "",
        address: property.address || "",
        description: property.description || "",
        rentAmount: property.rentAmount || "",
        status: property.status || "available",

        bedrooms: property.bedrooms || 1,
        bathrooms: property.bathrooms || 1,
        area: property.area || "",
        parking: property.parking || false,
        propertyType: property.propertyType || "Apartment",

        image: null,
      });

      setPreview(property.image || "");
    } else {
      setFormData({
        title: "",
        address: "",
        description: "",
        rentAmount: "",
        status: "available",

        bedrooms: 1,
        bathrooms: 1,
        area: "",
        parking: false,
        propertyType: "Apartment",

        image: null,
      });

      setPreview("");
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });

    onSave(data);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 overflow-y-auto">

      <div className="bg-white rounded-2xl w-full max-w-2xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold mb-6">
          {property ? "Edit Property" : "Add Property"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Property Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
            required
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            type="number"
            name="rentAmount"
            placeholder="Rent Amount"
            value={formData.rentAmount}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
            required
          />

          <div className="grid grid-cols-2 gap-4">

            <input
              type="number"
              name="bedrooms"
              placeholder="Bedrooms"
              value={formData.bedrooms}
              onChange={handleChange}
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              name="bathrooms"
              placeholder="Bathrooms"
              value={formData.bathrooms}
              onChange={handleChange}
              className="border rounded-xl p-3"
            />

          </div>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="number"
              name="area"
              placeholder="Area (sq.ft)"
              value={formData.area}
              onChange={handleChange}
              className="border rounded-xl p-3"
            />

            <select
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
              className="border rounded-xl p-3"
            >
              <option>Apartment</option>
              <option>Villa</option>
              <option>House</option>
              <option>Studio</option>
              <option>Office</option>
            </select>

          </div>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
          </select>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="parking"
              checked={formData.parking}
              onChange={handleChange}
            />
            Parking Available
          </label>

          <div>

            <label className="font-semibold block mb-2">
              Property Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
            />

          </div>

          {preview && (

            <img
              src={preview}
              alt="Preview"
              className="w-full h-56 object-cover rounded-xl border"
            />

          )}

          <div className="flex justify-end gap-3 pt-5">

            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button type="submit">
              {property
                ? "Update Property"
                : "Add Property"}
            </Button>

          </div>

        </form>

      </div>

    </div>
  );
}