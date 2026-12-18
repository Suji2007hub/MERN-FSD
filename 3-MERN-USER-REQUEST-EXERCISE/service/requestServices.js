const Request = require("../model/requestSchema");


const createRequest = async (requestData) => {
  return await Request.create(requestData);
};


const getMyRequests = async (userId) => {
  return await Request.find({ user: userId })
    .sort({ createdAt: -1 });
};


const getAllRequests = async () => {
  return await Request.find()
    .populate("user", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });
};


const getRequestById = async (requestId) => {
  return await Request.findById(requestId)
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");
};


const updateRequest = async (request, updateData) => {
  Object.assign(request, updateData);
  return await request.save();
};


const deleteUserRequests = async (userId) => {
  return await Request.deleteMany({ user: userId });
};


module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateRequest,
  deleteUserRequests
};