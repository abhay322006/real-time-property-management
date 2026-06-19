import { useEffect, useState } from "react";
import Button from "./ui/Button";

export default function TenantModal({
  tenant,
  properties = [],
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  properties: [],
  rent: "",
  leaseStart: "",
  leaseEnd: "",
  status: "active",
  photo: "",
});

  useEffect(() => {
    if (tenant) {
      setFormData({
  name: tenant.name || "",
  email: tenant.email || "",
  phone: tenant.phone || "",

  properties: tenant.properties
    ? tenant.properties.map((p) => p._id)
    : [],

  rent: tenant.rent || "",

  leaseStart: tenant.leaseStart
    ? tenant.leaseStart.substring(0, 10)
    : "",

  leaseEnd: tenant.leaseEnd
    ? tenant.leaseEnd.substring(0, 10)
    : "",

  status: tenant.status || "active",

  photo: tenant.photo || "",
});
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        property: "",
        rent: "",
        leaseStart: "",
        leaseEnd: "",
        status: "active",
        photo: "",
      });
    }
  }, [tenant]);
const [photo, setPhoto] = useState(null);
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.type === "checkbox"
          ? e.target.checked
          : e.target.value,
    }));
  };

  const handleSubmit = (e) => {

  e.preventDefault();

  const data = new FormData();

  console.log("Submit Clicked");
console.log([...data.entries()]);

data.append("name", formData.name);

data.append("email", formData.email);

data.append("phone", formData.phone);
data.append(  "properties",  JSON.stringify(formData.properties));

data.append("rent", formData.rent);

data.append("leaseStart", formData.leaseStart);

data.append("leaseEnd", formData.leaseEnd);

data.append("status", formData.status);

  if (photo) {

    data.append("photo", photo);

  }

  onSave(data);

};

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl w-full max-w-2xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold mb-6">
          {tenant ? "Edit Tenant" : "Add Tenant"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Tenant Name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <div>

  <label className="font-semibold">
    Tenant Photo
  </label>

  <input
    type="file"
    accept="image/*"
    className="mt-2 w-full border rounded-lg p-2"
    onChange={(e) =>
      setPhoto(e.target.files[0])
    }
  />

</div>

          <input
            type="number"
            name="rent"
            placeholder="Monthly Rent"
            value={formData.rent}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <select
  multiple
  name="properties"
  value={formData.properties}
  onChange={(e) => {
    const values = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setFormData({
      ...formData,
      properties: values,
    });
  }}
>
  {properties.map((property) => (
    <option key={property._id} value={property._id}>
      {property.title}
    </option>
  ))}
</select>

          <input
            type="date"
            name="leaseStart"
            value={formData.leaseStart}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="date"
            name="leaseEnd"
            value={formData.leaseEnd}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-xl p-3 col-span-2"
          >
            <option value="active">
              Active
            </option>

            <option value="inactive">
              Inactive
            </option>
          </select>

          <input
            type="text"
            name="photo"
            placeholder="Photo URL (Cloudinary)"
            value={formData.photo}
            onChange={handleChange}
            className="border rounded-xl p-3 col-span-2"
          />

          <div className="flex justify-end gap-3 pt-4 col-span-2">

            <Button
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button type="submit">
              {tenant
                ? "Update Tenant"
                : "Add Tenant"}
            </Button>

          </div>

        </form>

      </div>

    </div>
  );
}