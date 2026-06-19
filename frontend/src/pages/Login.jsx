import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const data = await loginUser(formData);

      localStorage.setItem("token", data.token);

      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid Email or Password"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-900">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 to-indigo-900 text-white items-center justify-center">

        <div className="max-w-md">

          <h1 className="text-5xl font-bold mb-8">

            Property Management System

          </h1>

          <p className="text-xl text-gray-200">

            Manage Properties, Maintenance, Amenities &
            Bookings from one modern dashboard.

          </p>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex-1 flex items-center justify-center">

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-2xl p-10 w-[420px]"
        >
          <h2 className="text-4xl font-bold mb-2 text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mb-8">
            Login to continue
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-5">
              {error}
            </div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full border p-4 rounded-lg mb-5"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border p-4 rounded-lg mb-6"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg font-semibold transition"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;