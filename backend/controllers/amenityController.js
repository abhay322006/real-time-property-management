const Amenity = require("../models/Amenity");
const mongoose = require("mongoose");

const getAmenities = async (req, res) => {
  try {
    // Fetches all amenities to populate your frontend forms and drop-downs safely
    const amenities = await Amenity.find();
    return res.json(amenities);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const createAmenity = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Amenity name is required." });
    }
    const amenity = await Amenity.create(req.body);
    return res.status(201).json(amenity);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateAmenity = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Amenity ID format." });
    }
    const amenity = await Amenity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!amenity) {
      return res.status(404).json({ message: "Amenity not found." });
    }
    return res.json(amenity);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteAmenity = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Amenity ID format." });
    }
    const amenity = await Amenity.findByIdAndDelete(req.params.id);
    if (!amenity) {
      return res.status(404).json({ message: "Amenity not found." });
    }
    return res.json({ message: "Amenity deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAmenities,
  createAmenity,
  updateAmenity,
  deleteAmenity,
};