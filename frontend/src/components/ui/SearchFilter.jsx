import { FaSearch } from "react-icons/fa";

export default function SearchFilter({
  search,
  setSearch,
 status,
  setStatus,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center">

      <div className="relative w-full md:w-96">

        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search properties..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        />

      </div>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border rounded-xl px-5 py-3 bg-white"
      >
        <option value="">All Status</option>
        <option value="available">Available</option>
        <option value="occupied">Occupied</option>
      </select>

    </div>
  );
}