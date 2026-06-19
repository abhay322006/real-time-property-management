const upload = require("../middleware/upload");
const express = require("express");

const router = express.Router();

const {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require("../controllers/propertyController");

router.post("/",upload.single("image"),createProperty);

router.get("/", getProperties);

router.get("/:id", getPropertyById);

router.put("/:id",upload.single("image"), updateProperty);

router.delete("/:id", deleteProperty);

module.exports = router;