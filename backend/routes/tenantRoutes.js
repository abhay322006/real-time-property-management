const upload = require("../middleware/upload");
const express = require("express");
const router = express.Router();

const {
  getTenants,
  getTenantById,
  createTenant,
  updateTenant,
  deleteTenant,
} = require("../controllers/tenantController");

router.post(  "/",  upload.single("photo"),  createTenant);

router.get("/", getTenants);

router.get("/:id", getTenantById);

router.put(  "/:id",  upload.single("photo"),  updateTenant);

router.delete("/:id", deleteTenant);




module.exports = router;