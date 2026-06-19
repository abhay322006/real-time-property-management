function RecentActivity() {

  const activities = [

    "Property added successfully",

    "Swimming Pool booked",

    "Maintenance marked Completed",

    "New tenant registered",

    "Gym booking approved"

  ];

  return (

    <div className="bg-white rounded-3xl shadow p-6 mt-10">

      <h2 className="text-2xl font-bold mb-5">

        Recent Activity

      </h2>

      <div className="space-y-4">

        {activities.map((item, index) => (

          <div
            key={index}
            className="flex items-center gap-4 border-b pb-4"
          >

            <div className="w-3 h-3 rounded-full bg-blue-600"></div>

            <p className="text-gray-600">
              {item}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default RecentActivity;