const MaintenanceRequest = require("../models/MaintenanceRequest");

const createRequest = async (req, res) => {
  try {

    console.log("BODY:", req.body);

    const request = await MaintenanceRequest.create(req.body);

    res.status(201).json(request);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

const getRequests = async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find()
      .populate("property")
      .populate("tenant");

    res.json(requests);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const request = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(request);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteRequest = async (req, res) => {

  try {

    const request = await MaintenanceRequest.findByIdAndDelete(
      req.params.id
    );


    if(!request){

      return res.status(404).json({
        message:"Maintenance request not found"
      });

    }


    res.json({
      message:"Maintenance request deleted successfully"
    });


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};

module.exports = {
  createRequest,
  getRequests,
  updateRequestStatus,
  deleteRequest,
};

