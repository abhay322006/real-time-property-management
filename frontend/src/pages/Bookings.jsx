import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaPlus,
  FaSearch,
  FaCalendarAlt,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaRegClock,
} from "react-icons/fa";

import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService";

import { getAmenities } from "../services/amenityService";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Loader from "../components/ui/Loader";

export default function Bookings() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [formData, setFormData] = useState({
    amenity: "",
    user: "",
    bookingDate: "",
    checkInTime: "",
    checkOutTime: "",
    status: "Booked",
  });

  // Isolated data fetching to prevent global crashes
  const loadData = async () => {
    setLoading(true);
    
    // 1. Fetch Bookings Safely
    try {
      const bookingData = await getBookings();
      setBookings(Array.isArray(bookingData) ? bookingData : []);
    } catch (err) {
      console.error("❌ BOOKINGS FETCH ERROR:", err);
      toast.error("Could not fetch Bookings from backend server");
    }

    // 2. Fetch Amenities Safely
    try {
      const amenityData = await getAmenities();
      setAmenities(Array.isArray(amenityData) ? amenityData : []);
    } catch (err) {
      console.error("❌ AMENITIES FETCH ERROR:", err);
      toast.error("Could not fetch Amenities from backend server");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredBookings = useMemo(() => {
    if (!Array.isArray(bookings)) return [];
    return bookings.filter((item) => {
      if (!item) return false;
      const amenityName = item.amenity?.name || "";
      const userName = item.user?.name || item.user?.email || "";

      const matchesSearch =
        amenityName.toLowerCase().includes(search.toLowerCase()) ||
        userName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const total = bookings.length;
  const booked = bookings.filter((b) => b.status === "Booked").length;
  const checkedIn = bookings.filter((b) => b.status === "Checked-In").length;
  const completed = bookings.filter((b) => b.status === "Completed").length;

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.user) delete payload.user;

      if (selectedBooking) {
        await updateBooking(selectedBooking._id, payload);
        toast.success("Booking details updated successfully!");
      } else {
        await createBooking(payload);
        toast.success("New booking slot reserved!");
      }
      setShowModal(false);
      loadData();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to cancel and delete this booking?")) return;
    try {
      await deleteBooking(id);
      toast.success("Booking deleted successfully");
      loadData();
    } catch (error) {
      toast.error("Failed to delete booking");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      {/* Premium Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative p-10 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-5xl font-black tracking-tight">Bookings Manager</h1>
            <p className="mt-2 opacity-90 text-lg font-medium">
              Track and schedule real-time slots for all layout amenities.
            </p>
          </div>
          <Button
            onClick={() => {
              setSelectedBooking(null);
              setFormData({
                amenity: "",
                user: "",
                bookingDate: "",
                checkInTime: "",
                checkOutTime: "",
                status: "Booked",
              });
              setShowModal(true);
            }}
            className="bg-white text-indigo-700 hover:bg-gray-100 font-bold px-6 py-3 rounded-xl shadow-lg transition"
          >
            <FaPlus className="mr-2 inline" /> Add New Booking
          </Button>
        </div>
      </motion.div>

      {/* Analytics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-xl border-l-4 border-indigo-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Total Bookings</p>
              <h2 className="text-4xl font-black mt-2 text-gray-800">{total}</h2>
            </div>
            <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600">
              <FaCalendarAlt size={28} />
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-xl border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Reserved</p>
              <h2 className="text-4xl font-black mt-2 text-blue-600">{booked}</h2>
            </div>
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FaRegClock size={28} />
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-xl border-l-4 border-amber-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Active In</p>
              <h2 className="text-4xl font-black mt-2 text-amber-600">{checkedIn}</h2>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl text-amber-600">
              <FaCheckCircle size={28} />
            </div>
          </div>
        </Card>

        <Card className="hover:shadow-xl border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Completed</p>
              <h2 className="text-4xl font-black mt-2 text-green-600">{completed}</h2>
            </div>
            <div className="p-4 bg-green-50 rounded-2xl text-green-600">
              <FaCheckCircle size={28} />
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Toolbar Area */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by amenity or tenant name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition font-medium text-gray-700"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium text-gray-700 bg-white transition"
          >
            <option value="">Filter by Status (All)</option>
            <option value="Booked">Booked</option>
            <option value="Checked-In">Checked-In</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </Card>

      {/* Booking Records Table */}
      <Card className="overflow-hidden p-0 rounded-2xl border border-gray-100 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider border-b border-gray-100">
                <th className="p-5">Amenity</th>
                <th className="p-5">User / Tenant</th>
                <th className="p-5">Date</th>
                <th className="p-5">Time Slot</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-20 text-gray-400 font-medium text-lg">
                    No matching booking logs found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/80 transition duration-150">
                    <td className="p-5 font-bold text-gray-900">{item.amenity?.name || "Deleted Amenity"}</td>
                    <td className="p-5 font-medium text-gray-600">{item.user?.name || item.user?.email || "Walk-in Guest"}</td>
                    <td className="p-5 font-semibold text-gray-500">{formatDate(item.bookingDate)}</td>
                    <td className="p-5">
                      <span className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide">
                        {item.checkInTime} — {item.checkOutTime}
                      </span>
                    </td>
                    <td className="p-5">
                      <Badge
                        text={item.status}
                        color={
                          item.status === "Completed" ? "green" :
                          item.status === "Checked-In" ? "amber" : "blue"
                        }
                      />
                    </td>
                    <td className="p-5">
                      <div className="flex justify-center items-center gap-3">
                        <Button
                          variant="secondary"
                          className="p-2.5 text-indigo-600 hover:bg-indigo-50 border border-transparent rounded-xl transition"
                          onClick={() => {
                            setSelectedBooking(item);
                            setFormData({
                              amenity: item.amenity?._id || "",
                              user: item.user?._id || "",
                              bookingDate: item.bookingDate ? new Date(item.bookingDate).toISOString().split("T")[0] : "",
                              checkInTime: item.checkInTime || "",
                              checkOutTime: item.checkOutTime || "",
                              status: item.status || "Booked",
                            });
                            setShowModal(true);
                          }}
                        >
                          <FaEdit size={16} />
                        </Button>
                        <Button
                          variant="danger"
                          className="p-2.5 text-red-600 hover:bg-red-50 border border-transparent rounded-xl transition"
                          onClick={() => handleDelete(item._id)}
                        >
                          <FaTrash size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Fully Scalable Creation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl w-full max-w-xl p-8 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-3xl font-black text-gray-800 tracking-tight mb-2">
              {selectedBooking ? "Modify Slot Booking" : "Reserve New Slot"}
            </h2>
            <p className="text-gray-500 text-sm mb-6 font-medium"> Fill out the required information carefully.</p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Select Amenity *</label>
                <select
                  value={formData.amenity}
                  onChange={(e) => setFormData({ ...formData, amenity: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium bg-white"
                  required
                >
                  <option value="">-- Choose Amenity --</option>
                  {amenities.map((a) => (
                    <option key={a._id} value={a._id}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Assign User ID (Optional)</label>
                <input
                  type="text"
                  placeholder="Enter User MongoDB ID if applicable"
                  value={formData.user}
                  onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Target Date *</label>
                <input
                  type="date"
                  value={formData.bookingDate}
                  onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Check-In *</label>
                  <input
                    type="time"
                    value={formData.checkInTime}
                    onChange={(e) => setFormData({ ...formData, checkInTime: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Check-Out *</label>
                  <input
                    type="time"
                    value={formData.checkOutTime}
                    onChange={(e) => setFormData({ ...formData, checkOutTime: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 ml-1">Operational Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-medium bg-white"
                >
                  <option value="Booked">Booked</option>
                  <option value="Checked-In">Checked-In</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border font-semibold text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-md"
                >
                  {selectedBooking ? "Save Changes" : "Confirm Booking"}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}