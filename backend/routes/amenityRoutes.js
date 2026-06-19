const express = require("express");
const router = express.Router();
const {
  getAmenities,
  createAmenity,
  updateAmenity,
  deleteAmenity
} = require("../controllers/amenityController");

router.get("/", getAmenities);
router.post("/", createAmenity);
router.put("/:id", updateAmenity);
router.delete("/:id", deleteAmenity);

module.exports = router;