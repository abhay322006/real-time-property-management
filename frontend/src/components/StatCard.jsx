import { FaArrowTrendUp } from "react-icons/fa6";

function StatCard({
  title,
  value,
  icon,
  color = "from-blue-600 to-cyan-500"
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg hover:shadow-2xl transition duration-300">

      <div
        className={`absolute top-0 right-0 h-24 w-24 rounded-full bg-gradient-to-br ${color} opacity-10`}
      ></div>

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {value}
          </h2>

          <div className="flex items-center gap-2 text-green-600 mt-4">

            <FaArrowTrendUp />

            <span className="text-sm">
              Live Data
            </span>

          </div>

        </div>

        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white text-3xl`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;