import {
  FaBuilding,
  FaTools,
  FaSwimmingPool,
  FaCalendarPlus
} from "react-icons/fa";

function QuickActions() {

  const Button = ({ icon, text }) => (

    <button className="flex items-center gap-3 bg-white shadow rounded-2xl p-5 hover:scale-105 transition">

      <div className="text-blue-600 text-xl">
        {icon}
      </div>

      <span className="font-semibold">
        {text}
      </span>

    </button>

  );

  return (

    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-5">

        Quick Actions

      </h2>

      <div className="grid grid-cols-4 gap-5">

        <Button
          icon={<FaBuilding />}
          text="Add Property"
        />

        <Button
          icon={<FaTools />}
          text="Maintenance"
        />

        <Button
          icon={<FaSwimmingPool />}
          text="Amenities"
        />

        <Button
          icon={<FaCalendarPlus />}
          text="New Booking"
        />

      </div>

    </div>

  );

}

export default QuickActions;