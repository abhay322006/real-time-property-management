const Property = require("../models/Property");
const MaintenanceRequest = require("../models/MaintenanceRequest");
const Amenity = require("../models/Amenity");
const AmenityBooking = require("../models/AmenityBooking");

const getDashboardStats = async (req, res) => {
  try {
    const totalProperties =
      await Property.countDocuments();

    const totalMaintenance =
      await MaintenanceRequest.countDocuments();

    const pendingMaintenance =
      await MaintenanceRequest.countDocuments({
        status: "Pending",
      });

    const completedMaintenance =
      await MaintenanceRequest.countDocuments({
        status: "Completed",
      });

    const totalAmenities =
      await Amenity.countDocuments();

    const totalBookings =
      await AmenityBooking.countDocuments();

    res.json({
      totalProperties,
      totalMaintenance,
      pendingMaintenance,
      completedMaintenance,
      totalAmenities,
      totalBookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};