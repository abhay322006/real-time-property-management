function DashboardHeader() {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-extrabold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back 👋 Manage your properties in real-time.
        </p>

      </div>

      <div className="bg-white rounded-2xl shadow px-6 py-4">

        <p className="text-gray-400 text-sm">
          Today
        </p>

        <h2 className="font-bold text-xl">
          {new Date().toLocaleDateString()}
        </h2>

      </div>

    </div>
  );
}

export default DashboardHeader;