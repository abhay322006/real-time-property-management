const mongoose = require("mongoose");

const amenityBookingSchema = new mongoose.Schema(
  {
    amenity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Amenity",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    bookingDate: {
      type: Date,
      required: true,
    },

    checkInTime: {
      type: String,
      required: true,
    },

    checkOutTime: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Booked", "Checked-In", "Completed"],
      default: "Booked",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "AmenityBooking",
  amenityBookingSchema
);