const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    description: {
      type: String,
      default: "",
    },

    rentAmount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["available", "occupied"],
      default: "available",
    },

    // ===== NEW FIELDS =====

    image: {
      type: String,
      default: "",
    },

    bedrooms: {
      type: Number,
      default: 1,
    },

    bathrooms: {
      type: Number,
      default: 1,
    },

    area: {
      type: Number,
      default: 0,
    },

    parking: {
      type: Boolean,
      default: false,
    },

    propertyType: {
      type: String,
      enum: [
        "Apartment",
        "Villa",
        "House",
        "Studio",
        "Office",
      ],
      default: "Apartment",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", propertySchema);