import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 bg-gray-100 min-h-screen">

          <Outlet />

        </div>

      </div>

    </div>
  );
}

export default MainLayout;