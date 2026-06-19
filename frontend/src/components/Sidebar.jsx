import { NavLink } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import {
  FaHome,
  FaBuilding,
  FaTools,
  FaSwimmingPool,
  FaCalendarCheck,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-700"
    }`;

  return (

    <div className="w-64 bg-gray-900 text-white min-h-screen p-5">

      <h1 className="text-2xl font-bold mb-10">

        Property Manager

      </h1>

      <nav className="space-y-3">

        <NavLink to="/dashboard" className={linkClass}>
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink to="/properties" className={linkClass}>
          <FaBuilding />
          Properties
        </NavLink>

        <NavLink to="/maintenance" className={linkClass}>
          <FaTools />
          Maintenance
        </NavLink>

        <NavLink to="/amenities" className={linkClass}>
          <FaSwimmingPool />
          Amenities
        </NavLink>

        <NavLink to="/bookings" className={linkClass}>
          <FaCalendarCheck />
          Bookings
        </NavLink>

        <NavLink to = "/tenants"className={({ isActive }) =>`flex items-center gap-3 px-5 py-3 rounded-xl ${ isActive? "bg-blue-600 text-white"        : "text-gray-300 hover:bg-gray-700"
    }`
  }
>
  <FaUsers />
  <span>Tenants</span>
</NavLink>

        <button className="flex items-center gap-3 mt-10 text-red-400">

          <FaSignOutAlt />

          Logout

        </button>

      </nav>

    </div>

  );
}

export default Sidebar;