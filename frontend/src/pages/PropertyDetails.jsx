import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loader from "../components/ui/Loader";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

import { getPropertyById } from "../services/propertyService";

export default function PropertyDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [property, setProperty] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperty();
  }, []);

  const loadProperty = async () => {
    try {
      const data = await getPropertyById(id);

      setProperty(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!property) {
    return (
      <h2 className="text-center text-2xl mt-10">
        Property Not Found
      </h2>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      <Button
        variant="secondary"
        onClick={() => navigate(-1)}
      >
        ← Back
      </Button>

      {property.image ? (

        <img
          src={property.image}
          alt={property.title}
          className="w-full h-[450px] object-cover rounded-2xl shadow-lg"
        />

      ) : (

        <div className="h-[450px] rounded-2xl bg-gray-200 flex justify-center items-center">
          No Image
        </div>

      )}

      <div className="bg-white rounded-2xl shadow p-8">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">
              {property.title}
            </h1>

            <p className="text-gray-500 mt-2">
              {property.address}
            </p>

          </div>

          <Badge
            text={property.status}
            color={
              property.status === "available"
                ? "green"
                : "red"
            }
          />

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div>

            <h3 className="font-bold text-xl mb-3">
              Property Details
            </h3>

            <p>
              <strong>Rent :</strong> ₹{property.rentAmount}
            </p>

            <p className="mt-3">
              <strong>Description :</strong>
            </p>

            <p className="text-gray-600 mt-2">
              {property.description}
            </p>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-3">
              Extra Information
            </h3>

            <p>
              <strong>Created :</strong>{" "}
              {new Date(
                property.createdAt
              ).toLocaleDateString()}
            </p>

            <p className="mt-3">
              <strong>Updated :</strong>{" "}
              {new Date(
                property.updatedAt
              ).toLocaleDateString()}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}