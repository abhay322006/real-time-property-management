const AmenityBooking = require("../models/AmenityBooking");
const mongoose = require("mongoose");

const createBooking = async (req, res) => {
  try {
    const { amenity, bookingDate, checkInTime } = req.body;

    // Clone the request body to clean up empty relationship fields
    const bookingData = { ...req.body };
    
    // CRITICAL FIX: Strip out empty strings for optional ObjectIds to prevent Mongoose CastErrors
    if (!bookingData.user || bookingData.user.trim() === "") {
      delete bookingData.user;
    }

    // Structural Validations
    if (!mongoose.Types.ObjectId.isValid(amenity)) {
      return res.status(400).json({ message: "Invalid Amenity ID structural format." });
    }
    if (bookingData.user && !mongoose.Types.ObjectId.isValid(bookingData.user)) {
      return res.status(400).json({ message: "Invalid User ID structural format." });
    }

    // Check for duplicate allocations
    const existingBooking = await AmenityBooking.findOne({
      amenity,
      bookingDate,
      checkInTime,
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Booking slot already reserved for this time selection.",
      });
    }

    const booking = await AmenityBooking.create(bookingData);
    return res.status(201).json(booking);
  } catch (error) {
    console.error("❌ Booking Controller Create Error:", error.message);
    return res.status(500).json({
      message: error.message || "Internal database operational write failure.",
    });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await AmenityBooking.find()
      .populate("amenity")
      .populate("user");
    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateBooking = async (req, res) => {
  try {
    const bookingData = { ...req.body };
    if (!bookingData.user || bookingData.user.trim() === "") {
      delete bookingData.user;
    }

    const booking = await AmenityBooking.findByIdAndUpdate(
      req.params.id,
      bookingData,
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking log target not found." });
    }
    return res.json(booking);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await AmenityBooking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking log target not found." });
    }
    return res.json({ message: "Booking log purged successfully." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  updateBooking,
  deleteBooking,
};