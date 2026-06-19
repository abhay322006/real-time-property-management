const mongoose = require("mongoose");

const tenantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    properties: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
  },
],

    rent: {
      type: Number,
      required: true,
    },

    leaseStart: {
      type: Date,
      required: true,
    },

    leaseEnd: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    photo: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Tenant", tenantSchema);