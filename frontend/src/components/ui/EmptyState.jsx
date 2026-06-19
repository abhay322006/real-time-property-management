import { FaHome } from "react-icons/fa";

export default function EmptyState() {
  return (
    <div className="text-center py-24">

      <FaHome className="mx-auto text-6xl text-gray-300 mb-5" />

      <h2 className="text-2xl font-bold">
        No Properties Found
      </h2>

      <p className="text-gray-500 mt-2">
        Start by adding your first property.
      </p>

    </div>
  );
}