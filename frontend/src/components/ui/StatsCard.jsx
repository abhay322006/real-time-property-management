export default function StatsCard({
  title,
  value,
  color,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <p className="text-gray-500">
        {title}
      </p>

      <h2 className={`text-4xl font-bold mt-2 ${color}`}>
        {value}
      </h2>

    </div>
  );
}