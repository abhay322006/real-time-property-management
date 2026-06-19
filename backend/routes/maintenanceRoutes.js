console.log("Maintenance Route File Loaded");
const express = require("express");
const router = express.Router();
const Maintenance = require("../models/MaintenanceRequest");

// Direct API endpoint jo frontend ka table load karega
router.get("/", async (req, res) => {
  try {
    // Ye automatic tenant ka data bhi nikal lega database se
    const requests = await Maintenance.find()
  .populate("tenant")
  .populate("property");
    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;