import { useEffect, useState } from "react";
import {
  FaBuilding,
  FaTools,
  FaSwimmingPool,
  FaCalendarCheck,
} from "react-icons/fa";

import { getDashboardStats } from "../services/dashboardService";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalMaintenance: 0,
    totalAmenities: 0,
    totalBookings: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Properties",
      value: stats.totalProperties,
      icon: <FaBuilding size={28} />,
      color: "bg-blue-600",
    },
    {
      title: "Maintenance",
      value: stats.totalMaintenance,
      icon: <FaTools size={28} />,
      color: "bg-red-500",
    },
    {
      title: "Amenities",
      value: stats.totalAmenities,
      icon: <FaSwimmingPool size={28} />,
      color: "bg-green-600",
    },
    {
      title: "Bookings",
      value: stats.totalBookings,
      icon: <FaCalendarCheck size={28} />,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back 👋 Here's what's happening today.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card) => (

          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-500">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {card.value}
                </h2>

              </div>

              <div
                className={`${card.color} text-white p-4 rounded-xl`}
              >
                {card.icon}
              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-4">
            Recent Activity
          </h2>

          <div className="space-y-3">

            <div className="border-l-4 border-blue-500 pl-4">
              Property management system is running.
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              Database connected successfully.
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              Dashboard updated successfully.
            </div>

          </div>

        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-8 text-white">

          <h2 className="text-2xl font-bold">
            System Status
          </h2>

          <p className="mt-4 text-blue-100">
            All backend APIs are connected and
            working successfully.
          </p>

          <button className="mt-8 bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold">
            View Reports
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;