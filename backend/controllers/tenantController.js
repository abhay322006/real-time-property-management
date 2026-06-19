const Tenant = require("../models/Tenant");
// Create Tenant
const createTenant = async (req, res) => {
  try {

    const tenant = await Tenant.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,

     properties:
  req.body.properties && req.body.properties !== "undefined"
    ? JSON.parse(req.body.properties)
    : [],

      rent: Number(req.body.rent),

      leaseStart: new Date(req.body.leaseStart),

      leaseEnd: new Date(req.body.leaseEnd),

      status: req.body.status,

      photo: req.file
        ? req.file.path
        : req.body.photo || "",
    });

    res.status(201).json(tenant);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

   
  
// Get All Tenants
const getTenants = async (req, res) => {
  try {
    const tenants = await Tenant.find()
      .populate("properties", "title address rentAmount image status")
      .sort({ createdAt: -1 });

    res.json(tenants);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Tenant
const getTenantById = async (req, res) => {
  try {

    const tenant = await Tenant.findById(req.params.id)
      .populate("properties", "title address rentAmount image status")

    if (!tenant) {
      return res.status(404).json({
        message: "Tenant not found",
      });
    }

    res.json(tenant);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateTenant = async (req, res) => {

  try {

    const tenant = await Tenant.findByIdAndUpdate(

      req.params.id,

      {

        name: req.body.name,

        email: req.body.email,

        phone: req.body.phone,

        properties: JSON.parse(req.body.properties || "[]"),

        rent: Number(req.body.rent),

        leaseStart: new Date(req.body.leaseStart),

        leaseEnd: new Date(req.body.leaseEnd),

        status: req.body.status,

        ...(req.file && {
          photo: req.file.path,
        }),

      },

      {
        new: true,
      }

    );

    res.json(tenant);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

  

// Delete Tenant
const deleteTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findByIdAndDelete(req.params.id);

    if (!tenant) {
      return res.status(404).json({
        message: "Tenant not found",
      });
    }

    res.json({
      success: true,
      message: "Tenant deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




module.exports = {
  createTenant,
  getTenants,
  getTenantById,
  updateTenant,
  deleteTenant,
};